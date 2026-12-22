import type { EditedBook, EditorialRole, PeerReviewVenue } from '../types';

export const EDITED_BOOKS: EditedBook[] = [
  {
    title: 'Forests for Inclusive and Sustainable Economic Growth',
    publisher: 'Elsevier',
    year: 'May 2025',
    editors: 'Purabi Saikia, Amit Kumar, Mohammed Latif Khan, Xiangdong Lei',
    isbnPrint: '978-0-443-31406-3',
    isbnEbook: '978-0-443-31407-0',
    url: 'https://shop.elsevier.com/books/forests-for-inclusive-and-sustainable-economic-growth/saikia/978-0-443-31406-3',
    description:
      'Examines the nexus of forest governance, ecological conservation, and socio-economic development—covering carbon stocks, landscape restoration, invasive species, forest fires, and Earth observation assessments.',
    tags: ['Forest Ecology', 'Climate Mitigation', 'Participatory Management', 'Earth Observation'],
  },
  {
    title: 'Earth Observation in Urban Monitoring: Techniques and Challenges',
    publisher: 'Elsevier',
    year: '2023',
    editors: 'Amit Kumar, Prashant K. Srivastava, Purabi Saikia, Rajesh Kumar Mall',
    isbnPrint: '978-0-323-99164-3',
    isbnEbook: '978-0-323-95796-0',
    url: 'https://www.sciencedirect.com/book/9780323991643/earth-observation-in-urban-monitoring',
    description:
      'Comprehensive reference synthesizing modern remote sensing platforms, SAR applications, urban growth modelling, and urban environmental risk monitoring for sustainable city planning.',
    tags: ['Urban Remote Sensing', 'SAR', 'Growth Modelling', 'Environmental Monitoring'],
  },
];

export const EDITORIAL_ROLES: EditorialRole[] = [
  {
    journal: 'National Geographical Journal of India',
    publisher: 'NGSI, Varanasi',
    role: 'Editor (Since 2026)',
  },
  {
    journal: 'Scientific Reports',
    publisher: 'Springer Nature',
    role: 'Editorial Board Member (Since 2024)',
  },
  {
    journal: 'Frontiers in Ecology and Evolution',
    publisher: 'Frontiers',
    role: 'Associate Editor (Since 2023)',
    section: 'Conservation and Restoration Ecology',
  },
  {
    journal: 'Small-scale Forestry',
    publisher: 'Springer Nature',
    role: 'Associate Editor (Since 2026)',
  },
  {
    journal: 'SN Social Sciences',
    publisher: 'Springer Nature',
    role: 'Associate Editor (Since 2022)',
  },
  {
    journal: 'Discover Forests',
    publisher: 'Springer Nature',
    role: 'Editorial Board Member (Since 2025)',
  },
];

export const PEER_REVIEW_SUMMARY = {
  totalReviews: 80,
  totalJournals: 40,
  source: 'ORCID Verified Peer-Review Record',
};

export const TOP_PEER_REVIEW_VENUES: PeerReviewVenue[] = [
  { count: 14, journal: 'Journal of the Indian Society of Remote Sensing', issn: '0974-3006 / 0255-660X', publisher: 'Springer Nature' },
  { count: 10, journal: 'Geocarto International', issn: '1752-0762', publisher: 'Taylor & Francis' },
  { count: 8, journal: 'Environment, Development and Sustainability', issn: '1573-2975 / 1387-585X', publisher: 'Springer Nature' },
  { count: 5, journal: 'Remote Sensing in Earth Systems Sciences', issn: '2520-8195 / 2520-8209', publisher: 'Springer Nature' },
  { count: 4, journal: 'Journal of Earth System Science', issn: '2347-4327', publisher: 'Springer Nature' },
  { count: 3, journal: 'Energy Reports', issn: '2352-4847', publisher: 'Elsevier' },
  { count: 2, journal: 'Physics and Chemistry of the Earth', issn: '1474-7065', publisher: 'Elsevier' },
  { count: 2, journal: 'Ecological Informatics', issn: '1574-9541', publisher: 'Elsevier' },
  { count: 2, journal: 'Urban Climate', issn: '2212-0955', publisher: 'Elsevier' },
  { count: 2, journal: 'Environment and Planning B', issn: '2399-8091', publisher: 'SAGE' },
  { count: 2, journal: 'PLoS ONE', issn: '1932-6203', publisher: 'PLOS' },
  { count: 1, journal: 'Landscape and Urban Planning', issn: '0169-2046', publisher: 'Elsevier' },
];
