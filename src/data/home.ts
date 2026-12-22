export interface HomeResearchFocusItem {
  id: string;
  title: string;
}

export interface SelectedPublicationItem {
  id: string;
  title: string;
  year: string;
  journal: string;
  citations?: string;
  url: string;
}

export interface MilestoneItem {
  year: string;
  summary: string;
}

export const HOME_RESEARCH_FOCUS: HomeResearchFocusItem[] = [
  { id: 'forest-dynamics', title: 'Forest Dynamics & Carbon Sequestration' },
  { id: 'urban-science', title: 'Urban Science & Thermal Resilience' },
  { id: 'hazard-risk', title: 'Hazard-Risk & Climate Extremes' },
  { id: 'multi-sensor-geo-ai', title: 'Multi-Sensor Earth Observation & Geo-AI' },
];

export const SELECTED_PUBLICATIONS: SelectedPublicationItem[] = [
  {
    id: 'sciadv-mycorrhizal-2025',
    title: 'Mycorrhizal symbioses and tree diversity in global forest communities',
    year: '2025',
    journal: 'Science Advances',
    url: 'https://www.science.org/doi/10.1126/sciadv.adt5743',
  },
  {
    id: 'pnas-tree-species-2022',
    title: 'The number of tree species on Earth',
    year: '2022',
    journal: 'PNAS',
    citations: '373+ citations',
    url: 'https://www.pnas.org/doi/10.1073/pnas.2115329119',
  },
  {
    id: 'nee-colimitation-2022',
    title: 'Co-limitation towards lower latitudes shapes global forest diversity gradients',
    year: '2022',
    journal: 'Nature Ecology & Evolution',
    citations: '146+ citations',
    url: 'https://doi.org/10.1038/s41559-022-01831-x',
  },
];

export const RECENT_MILESTONES: MilestoneItem[] = [
  { year: '2026', summary: 'Fulbright Campus Representative, BHU' },
  { year: '2025', summary: 'P.R. Pisharoty Memorial Award (ISRS)' },
  { year: '2024', summary: 'Professor, BHU · NAGI Award' },
  { year: '2023', summary: 'Fulbright-Nehru Fellowship (USIEF)' },
];
