export interface HomeResearchFocusItem {
  id: string;
  title: string;
  summary: string;
}

export interface SelectedPublicationItem {
  id: string;
  title: string;
  authors: string;
  year: string;
  journal: string;
  citations?: string;
  url: string;
}

export interface MilestoneItem {
  year: string;
  summary: string;
}

export const RESEARCH_NETWORKS: string[] = [
  'ISRO–SAC',
  'MoEFCC (LTEO)',
  'DBT',
  'Fulbright–Nehru',
  'GFBI',
  'IUCN–CEM',
  'AGU',
  'ISRS Varanasi',
];

export const HOME_RESEARCH_FOCUS: HomeResearchFocusItem[] = [
  {
    id: 'forest-dynamics',
    title: 'Forest Dynamics & Carbon Sequestration',
    summary: 'Tree diversity, wildfires, invasive species, and biomass across Indian and global forests.',
  },
  {
    id: 'urban-science',
    title: 'Urban Science & Thermal Resilience',
    summary: 'Urban growth, local climate zones, and heat islands informing green infrastructure.',
  },
  {
    id: 'hazard-risk',
    title: 'Hazard-Risk & Climate Extremes',
    summary: 'Floods, seismic vulnerability, heatwaves, and cyclones across Himalayan and South Asian basins.',
  },
  {
    id: 'multi-sensor-geo-ai',
    title: 'Multi-Sensor Earth Observation & Geo-AI',
    summary: 'Hyperspectral, SAR, Google Earth Engine, and deep learning for ecological monitoring.',
  },
];

export const SELECTED_PUBLICATIONS: SelectedPublicationItem[] = [
  {
    id: 'sciadv-mycorrhizal-2025',
    title: 'Mycorrhizal symbioses and tree diversity in global forest communities',
    authors: 'Jiang F., ..., Kumar A., et al.',
    year: '2025',
    journal: 'Science Advances',
    url: 'https://www.science.org/doi/10.1126/sciadv.adt5743',
  },
  {
    id: 'pnas-tree-species-2022',
    title: 'The number of tree species on Earth',
    authors: 'Gatti R.C., ..., Kumar A., et al.',
    year: '2022',
    journal: 'PNAS',
    citations: '373+ citations',
    url: 'https://www.pnas.org/doi/10.1073/pnas.2115329119',
  },
  {
    id: 'nee-colimitation-2022',
    title: 'Co-limitation towards lower latitudes shapes global forest diversity gradients',
    authors: 'Liang J., ..., Kumar A., et al.',
    year: '2022',
    journal: 'Nature Ecology & Evolution',
    citations: '146+ citations',
    url: 'https://doi.org/10.1038/s41559-022-01831-x',
  },
  {
    id: 'ppg-morphologies-2026',
    title: 'Evaluating the Role of Diverse Morphologies in Regulating Urban Thermal Environments',
    authors: 'Upreti M., Kumar A.*',
    year: '2026',
    journal: 'Progress in Physical Geography',
    url: 'https://doi.org/10.1177/03091333261513519',
  },
  {
    id: 'fe-tree-density-2026',
    title:
      'Continental-scale mapping of forest tree density in North America using remote sensing and deep learning with uncertainty quantification',
    authors: 'Ahmad M., Tang Y., Kumar A., ..., Liang J.',
    year: '2026',
    journal: 'Forest Ecosystems',
    url: 'https://www.sciencedirect.com/science/article/pii/S2197562026000448',
  },
  {
    id: 'stoten-covid-2020',
    title:
      'The dark cloud with a silver lining: Assessing the impact of the SARS COVID-19 pandemic on the global environment',
    authors: 'Lal P., Kumar A.*, et al.',
    year: '2020',
    journal: 'Science of the Total Environment',
    citations: '259+ citations',
    url: 'https://doi.org/10.1016/j.scitotenv.2020.139297',
  },
];

export const RECENT_MILESTONES: MilestoneItem[] = [
  {
    year: '2026',
    summary: 'Fulbright Campus Representative, BHU; new ISRO-SAC wildfire & carbon grant.',
  },
  {
    year: '2025',
    summary: 'P.R. Pisharoty Memorial Award (ISRS); Elsevier edited book.',
  },
  {
    year: '2024',
    summary: 'Joined BHU as Professor; NAGI Eminent Geographer’s Award & Purdue travel award.',
  },
  {
    year: '2023',
    summary: 'Fulbright-Nehru Academic & Professional Excellence Fellowship (USIEF).',
  },
];

export const HOME_LEADERSHIP: { role: string; italicParts?: string[] }[] = [
  {
    role: 'President, ISRS Varanasi Chapter',
  },
  {
    role: 'Editor, National Geographical Journal of India',
    italicParts: ['National Geographical Journal of India'],
  },
  {
    role: 'Editorial Board, Scientific Reports & Discover Forests',
    italicParts: ['Scientific Reports', 'Discover Forests'],
  },
  {
    role: 'Associate Editor, Frontiers in Ecology and Evolution, SN Social Sciences & Small Scale Forest',
    italicParts: ['Frontiers in Ecology and Evolution', 'SN Social Sciences', 'Small Scale Forest'],
  },
];
