import items from './publications.json';
export interface PublicationRecord {
  id: string;
  title: string;
  authors: string[];
  year: number;
  date: string;
  journal: string;
  reference: string;
  doi: string;
  url: string;
  arxiv?: string;
  catalog?: string;
  summary?: { en: string; zh: string };
}
export const publications: PublicationRecord[] = items;

export const samples = [
  { name: 'Master Sample', count: 1184574, bands: 'HSC grizy', color: 'var(--bar-1)' },
  { name: 'HSC+WISE', count: 371777, bands: 'HSC + WISE', color: 'var(--bar-2)' },
  { name: 'GoldenU', count: 87460, bands: 'HSC + WISE + UKIDSS', color: 'var(--bar-3)' },
  { name: 'GoldenV', count: 120572, bands: 'HSC + WISE + VISTA', color: 'var(--bar-4)' },
];

export const qhscFigures = {
  skyDensity: {
    src: '/research/qhsc-sky-density.webp',
    width: 1188,
    height: 795,
    alt: {
      en: 'HEALPix sky number density maps of high-purity QHSC quasar candidates across the HSC Wide Survey fields',
      zh: 'QHSC 高纯度类星体候选体在 HSC Wide 巡天各天区的 HEALPix 数密度分布图',
    },
    caption: {
      en: 'HEALPix number density maps of high-purity QHSC quasar candidates (p_QSO > 0.95) across HSC-SSP Wide fields. From Zhu et al. (2026, ApJS 282, 38).',
      zh: 'QHSC 高纯度类星体候选体（p_QSO > 0.95）在 HSC-SSP Wide 各天区的 HEALPix 数密度分布图。引自 Zhu et al. (2026, ApJS 282, 38)。',
    },
  },
  photoz: {
    src: '/research/qhsc-photoz.webp',
    width: 2000,
    height: 665,
    alt: {
      en: 'Photometric versus spectroscopic redshift 2D density distributions and normalized residuals across the four QHSC samples',
      zh: 'QHSC 四个样本的测光红移与光谱红移二维密度分布及归一化残差图',
    },
    caption: {
      en: 'Bagged XGBoost photometric redshifts (z_phot) versus spectroscopic redshifts (z_spec) and normalized residuals across the four QHSC samples. From Zhu et al. (2026, ApJS 282, 38).',
      zh: 'Bagging 集成 XGBoost 测光红移（z_phot）与光谱红移（z_spec）对比及归一化残差分布。引自 Zhu et al. (2026, ApJS 282, 38)。',
    },
  },
};
