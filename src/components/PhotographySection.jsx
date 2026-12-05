import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Close,
  Add,
} from '@carbon/icons-react';
import { getPortfolioPhotos } from '../data/photos';

const COPY = {
  en: {
    title: 'Photography',
    subtitle:
      'Selected visual studies — light, movement, and architectural geometry.',
    allFilter: 'All',
    viewGrid: 'Grid',
    viewJournal: 'Journal',
    addLocal: 'Preview local photos',
    folderHint:
      'Drop images into src/assets/photos/ to include them permanently.',
    closeLabel: 'Close lightbox',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
  },
  fr: {
    title: 'Photographie',
    subtitle:
      'Sélection photographique — lumière, mouvement et géométrie architecturale.',
    allFilter: 'Toutes',
    viewGrid: 'Grille',
    viewJournal: 'Journal',
    addLocal: 'Prévisualiser des photos',
    folderHint:
      'Déposez vos images dans src/assets/photos/ pour les intégrer de façon permanente.',
    closeLabel: 'Fermer la vue plein écran',
    prevPhoto: 'Photo précédente',
    nextPhoto: 'Photo suivante',
  },
};

export default function PhotographySection({ lang = 'en' }) {
  const t = COPY[lang] || COPY.en;
  const basePhotos = useMemo(() => getPortfolioPhotos(), []);
  const [localPhotos, setLocalPhotos] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState('ALL');
  const [layoutMode, setLayoutMode] = useState('grid'); // 'grid' | 'journal'
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allPhotos = useMemo(
    () => [...localPhotos, ...basePhotos],
    [localPhotos, basePhotos]
  );

  const seriesList = useMemo(() => {
    const seen = [];
    for (const p of allPhotos) {
      const s = p.series?.[lang] || p.series?.en || '';
      if (s && !seen.includes(s)) seen.push(s);
    }
    return seen;
  }, [allPhotos, lang]);

  const effectiveSeries =
    selectedSeries === 'ALL' || seriesList.includes(selectedSeries)
      ? selectedSeries
      : 'ALL';

  const filteredPhotos = useMemo(() => {
    if (effectiveSeries === 'ALL') return allPhotos;
    return allPhotos.filter(
      (p) => (p.series?.[lang] || p.series?.en) === effectiveSeries
    );
  }, [allPhotos, effectiveSeries, lang]);

  const handleLocalUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const added = files.map((file, idx) => {
      const cleanName = file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      const title =
        cleanName.charAt(0).toUpperCase() + cleanName.slice(1) || 'Untitled';
      return {
        id: `local-${Date.now()}-${idx}`,
        src: URL.createObjectURL(file),
        title: { en: title, fr: title },
        location: { en: '', fr: '' },
        year: String(new Date().getFullYear()),
        series: { en: 'Preview', fr: 'Aperçu' },
        specs: file.name,
        caption: { en: '', fr: '' },
      };
    });

    setLocalPhotos((prev) => [...added, ...prev]);
    e.target.value = '';
  };

  // Keyboard navigation inside lightbox (stops propagation so App category arrows don't fire)
  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        e.preventDefault();
        setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        e.preventDefault();
        setLightboxIndex(
          (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="photography" className="cv-section cv-section-single photo-editorial-section">
      <div className="cv-section-header">
        <div className="cv-section-eyebrow etiquette">09</div>
        <div className="cv-section-title-wrap">
          <h2 className="cv-section-title">{t.title}</h2>
          <p className="photo-editorial-subtitle">{t.subtitle}</p>
        </div>
      </div>

      {/* Minimal Filter & Layout Bar */}
      <div className="photo-toolbar no-print">
        <div className="cv-filter-bar photo-filter-bar" role="group">
          <button
            type="button"
            className={`cv-filter-chip etiquette ${
              effectiveSeries === 'ALL' ? 'is-active' : ''
            }`}
            onClick={() => setSelectedSeries('ALL')}
          >
            {t.allFilter} ({allPhotos.length})
          </button>

          {seriesList.map((series) => {
            const count = allPhotos.filter(
              (p) => (p.series?.[lang] || p.series?.en) === series
            ).length;
            return (
              <button
                key={series}
                type="button"
                className={`cv-filter-chip etiquette ${
                  effectiveSeries === series ? 'is-active' : ''
                }`}
                onClick={() => setSelectedSeries(series)}
              >
                {series} ({count})
              </button>
            );
          })}
        </div>

        <div className="photo-toolbar-right">
          <label className="photo-add-trigger etiquette" title={t.folderHint}>
            <Add size={14} />
            <span>{t.addLocal}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleLocalUpload}
              hidden
            />
          </label>

          <span className="photo-toolbar-sep" aria-hidden="true">·</span>

          <button
            type="button"
            className={`cv-filter-chip etiquette ${
              layoutMode === 'grid' ? 'is-active' : ''
            }`}
            onClick={() => setLayoutMode('grid')}
          >
            {t.viewGrid}
          </button>

          <button
            type="button"
            className={`cv-filter-chip etiquette ${
              layoutMode === 'journal' ? 'is-active' : ''
            }`}
            onClick={() => setLayoutMode('journal')}
          >
            {t.viewJournal}
          </button>
        </div>
      </div>

      {/* Frameless Editorial Gallery */}
      <div
        className={`photo-gallery ${
          layoutMode === 'journal' ? 'is-journal' : 'is-grid'
        }`}
      >
        {filteredPhotos.map((photo, idx) => {
          const title = photo.title?.[lang] || photo.title?.en;
          const location = photo.location?.[lang] || photo.location?.en;
          const series = photo.series?.[lang] || photo.series?.en;
          const caption = photo.caption?.[lang] || photo.caption?.en;
          const plateNum = String(idx + 1).padStart(2, '0');

          return (
            <figure key={photo.id} className="photo-plate">
              <button
                type="button"
                className="photo-image-btn"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${title} (${plateNum})`}
              >
                <div className="photo-image-frame">
                  <img
                    src={photo.src}
                    alt={title}
                    className="photo-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </button>

              <figcaption className="photo-caption-row">
                <div className="photo-caption-primary">
                  <span className="photo-plate-num number">[{plateNum}]</span>
                  <span className="photo-plate-title">{title}</span>
                </div>

                <div className="photo-caption-meta etiquette">
                  {[location, photo.year, series, photo.specs]
                    .filter(Boolean)
                    .join(' · ')}
                </div>

                {caption && <p className="photo-plate-desc">{caption}</p>}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <p className="photo-folder-hint etiquette no-print">{t.folderHint}</p>

      {/* Full-Screen Editorial Lightbox */}
      {activePhoto && (
        <div
          className="photo-lightbox no-print"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="photo-lightbox-top"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="etiquette number">
              [{String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredPhotos.length).padStart(2, '0')}]
            </span>

            <button
              type="button"
              className="photo-lightbox-icon-btn"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.closeLabel}
            >
              <Close size={22} />
            </button>
          </div>

          <div
            className="photo-lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="photo-lightbox-nav photo-lightbox-prev"
              onClick={() =>
                setLightboxIndex(
                  (prev) =>
                    (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              aria-label={t.prevPhoto}
            >
              <ChevronLeft size={24} />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.title?.[lang] || activePhoto.title?.en}
              className="photo-lightbox-img"
            />

            <button
              type="button"
              className="photo-lightbox-nav photo-lightbox-next"
              onClick={() =>
                setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length)
              }
              aria-label={t.nextPhoto}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div
            className="photo-lightbox-caption"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="photo-lightbox-title">
              {activePhoto.title?.[lang] || activePhoto.title?.en}
            </div>
            <div className="photo-lightbox-meta etiquette">
              {[
                activePhoto.location?.[lang] || activePhoto.location?.en,
                activePhoto.year,
                activePhoto.series?.[lang] || activePhoto.series?.en,
                activePhoto.specs,
              ]
                .filter(Boolean)
                .join(' · ')}
            </div>
            {(activePhoto.caption?.[lang] || activePhoto.caption?.en) && (
              <p className="photo-lightbox-desc">
                {activePhoto.caption?.[lang] || activePhoto.caption?.en}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
