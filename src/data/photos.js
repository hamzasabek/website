/**
 * Photography Portfolio Data & Auto-Discovery
 *
 * Standardized collection of 15 monochrome documentary & street photographs
 * stored in `src/assets/photos/` (3:2 landscapes at 1500x1000, 3:4 portraits at 1200x1600).
 */

const discoveredModules = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

export const PHOTO_METADATA = {
  '01_paris_cgt_march.jpg': {
    title: {
      en: 'Linked Arms in the March',
      fr: 'Bras liés dans le cortège',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Social Movements', fr: 'Mouvements sociaux' },
  },
  '02_paris_gendarmerie_sit_in.jpg': {
    title: {
      en: 'Sit-in Before the Shields',
      fr: 'Sit-in devant les boucliers',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2022',
    series: { en: 'Social Movements', fr: 'Mouvements sociaux' },
  },
  '03_paris_shield_line.jpg': {
    title: {
      en: 'Shield Line on the Boulevard',
      fr: 'Ligne de boucliers sur le boulevard',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Social Movements', fr: 'Mouvements sociaux' },
  },
  '04_paris_education_protest.jpg': {
    title: {
      en: 'Education Is Not for Sale',
      fr: 'L’éducation n’est pas à vendre',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2022',
    series: { en: 'Social Movements', fr: 'Mouvements sociaux' },
  },
  '05_paris_bnf_esplanade.jpg': {
    title: {
      en: 'Crossing the Esplanade',
      fr: 'Traversée de l’esplanade',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2022',
    series: { en: 'Street & Urban', fr: 'Rue & Urbain' },
  },
  '06_liege_rooftop_skate.jpg': {
    title: {
      en: 'Balance Above the Skyline',
      fr: 'Équilibre au-dessus des toits',
    },
    location: { en: 'Liège, Belgium', fr: 'Liège, Belgique' },
    year: '2022',
    series: { en: 'Street & Urban', fr: 'Rue & Urbain' },
  },
  '07_paris_reforme_retraites.jpg': {
    title: {
      en: 'Under the Banner',
      fr: 'Sous la banderole',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Social Movements', fr: 'Mouvements sociaux' },
  },
  '08_billiards_table_study.jpg': {
    title: {
      en: 'Break & Shadow (35mm)',
      fr: 'Casse et clair-obscur (35mm)',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Intimate & Daily', fr: 'Intime & Quotidien' },
  },
  '09_palermo_piazza_chairs.jpg': {
    title: {
      en: 'Waiting on the Piazza',
      fr: 'L’attente sur la piazza',
    },
    location: { en: 'Palermo, Italy', fr: 'Palerme, Italie' },
    year: '2022',
    series: { en: 'Italy Series', fr: 'Série Italie' },
  },
  '10_napoli_diego_trattoria.jpg': {
    title: {
      en: 'Diego Vive — Trattoria Wall',
      fr: 'Diego Vive — Mur de trattoria',
    },
    location: { en: 'Naples, Italy', fr: 'Naples, Italie' },
    year: '2022',
    series: { en: 'Italy Series', fr: 'Série Italie' },
  },
  '11_isola_delle_femmine_harbor.jpg': {
    title: {
      en: 'Morning Catch at the Quay',
      fr: 'Retour de pêche sur le quai',
    },
    location: {
      en: 'Isola delle Femmine, Sicily',
      fr: 'Isola delle Femmine, Sicile',
    },
    year: '2022',
    series: { en: 'Italy Series', fr: 'Série Italie' },
  },
  '12_palermo_market_butcher.jpg': {
    title: {
      en: 'Market Stall Still Life',
      fr: 'Nature morte au marché',
    },
    location: { en: 'Palermo, Italy', fr: 'Palerme, Italie' },
    year: '2022',
    series: { en: 'Italy Series', fr: 'Série Italie' },
  },
  '13_haircut_hands_I.jpg': {
    title: {
      en: 'Gesture & Clippers I',
      fr: 'Le geste et la tondeuse I',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Intimate & Daily', fr: 'Intime & Quotidien' },
  },
  '14_haircut_clippers_II.jpg': {
    title: {
      en: 'After the Cut II',
      fr: 'Après la coupe II',
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    year: '2023',
    series: { en: 'Intimate & Daily', fr: 'Intime & Quotidien' },
  },
  '15_canal_gables_skyline.jpg': {
    title: {
      en: 'Gables & Tower Reflections',
      fr: 'Pignons et reflets sur le canal',
    },
    location: { en: 'Europe', fr: 'Europe' },
    year: '2023',
    series: { en: 'Street & Urban', fr: 'Rue & Urbain' },
  },
};

function humanizeFilename(filename) {
  const base = filename
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_\s]*/, '');
  const words = base.split(/[-_\s]+/).filter(Boolean);
  const title =
    words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ') || 'Untitled Study';
  return title;
}

export function getPortfolioPhotos() {
  const entries = Object.entries(discoveredModules).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  return entries.map(([path, src], idx) => {
    const filename = path.split('/').pop();
    const meta = PHOTO_METADATA[filename] || {};
    const fallbackTitle = humanizeFilename(filename);

    return {
      id: filename,
      index: idx + 1,
      src,
      title: meta.title || { en: fallbackTitle, fr: fallbackTitle },
      location: meta.location || { en: '', fr: '' },
      year: meta.year || '2023',
      series: meta.series || { en: 'Selected', fr: 'Sélection' },
      specs: meta.specs || '',
      caption: meta.caption || { en: '', fr: '' },
    };
  });
}
