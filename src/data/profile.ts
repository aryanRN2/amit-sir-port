import type { ProfileData } from '../types';

export const PROFILE: ProfileData = {
  name: 'Amit Kumar',
  honorific: 'Prof.',
  designation: 'Professor (Full)',
  department: 'Department of Geography',
  institute: 'Institute of Science',
  university: 'Banaras Hindu University (BHU)',
  location: 'Varanasi, Uttar Pradesh, India',
  postalAddress:
    'Department of Geography, Institute of Science, Banaras Hindu University (BHU), Varanasi – 221005, Uttar Pradesh, India',
  primaryEmail: 'kumar8@bhu.ac.in',
  secondaryEmails: [
    { label: 'Purdue University', email: 'kumar821@purdue.edu' },
    { label: 'Alternate', email: 'amit.iirs@gmail.com' },
  ],
  // Local verified portrait downloaded from BHU Faculty Profile (FA001449)
  photoUrl: '/portrait.jpeg',
  photoFallback: 'AK',
  tagline:
    'Translating multi-sensor Earth observation, machine learning, and geo-technologies into ecological resilience across urban and forested landscapes.',
  shortAffiliation:
    'Former Fulbright-Nehru Fellow at Purdue University, USA · Principal Investigator for ISRO, DBT & MoEFCC (LTEO) National Initiatives',
  bioParagraphs: [
    'Prof. Amit Kumar is a Professor in the Department of Geography, Institute of Science, Banaras Hindu University (BHU), India. Previously, he served as a Fulbright-Nehru Visiting Scholar in the Department of Forestry and Natural Resources (FACAI Lab) at Purdue University, USA, as Professor of Geography at Sikkim University, and as Assistant Professor of Geoinformatics at the Central University of Jharkhand (2012–2023).',
    'His interdisciplinary research investigates ecological risk across urban and forested landscapes by translating machine learning and geo-technologies into actionable pathways for sustainable ecosystems and societies. Using multi-sensor satellite and airborne approaches, his group works to augment the ecological resilience of urban and forest ecosystems and to design nature-based disaster risk reduction strategies for geo-environmental hazards in vulnerable regions, including the Himalayas.',
    'He has led pioneering national and international R&D projects funded by ISRO (Space Applications Centre), the Department of Biotechnology (DBT), MoEFCC, and the Columbia Water Centre—focusing on baseline bioresource databases, spatio-temporal biomass estimation, invasive plant mapping, and geo-environmental hazard assessment. His leadership in India’s Long-Term Ecological Observatories (LTEO) Programme with IISc Bangalore marks a milestone in understanding climate change impacts on forest dynamics and soil processes.',
    'Prof. Kumar’s scholarship appears in premier international venues including Nature Ecology & Evolution, PNAS, Science Advances, PLoS Biology, Science of the Total Environment, Cities, and Applied Geography. He serves on the editorial boards of Scientific Reports, Frontiers in Ecology and Evolution, Small-scale Forestry, SN Social Sciences, and Discover Forests, and has completed 80 verified peer reviews across 40 journals.',
  ],
  keywords: [
    'Global Forest Dynamics',
    'Remote Sensing & GIS',
    'Urban Ecosystems & Green Spaces',
    'Landscape Ecology',
    'Hazards-Risk & Resilience',
    'Geospatial Modelling & AI/ML',
    'Airborne Hyperspectral & SAR',
    'Above-Ground Biomass',
    'Climate Change Adaptation',
  ],
  identifiers: {
    facultyId: 'FA001449',
    orcid: '0000-0002-4582-5677',
    researcherId: 'H-5240-2012',
    scopusIds: ['49863467600', '9244865300'],
    googleScholarId: 'qR0tCrIAAAAJ',
    openAlexId: 'A5086897047',
    loopProfileId: '1519997',
    sciProfilesId: '25132',
  },
  links: [
    {
      label: 'Google Scholar',
      value: 'qR0tCrIAAAAJ',
      url: 'https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en',
      category: 'index',
    },
    {
      label: 'ORCID',
      value: '0000-0002-4582-5677',
      url: 'https://orcid.org/0000-0002-4582-5677',
      category: 'index',
    },
    {
      label: 'ResearchGate',
      value: 'Amit-Kumar-538',
      url: 'https://www.researchgate.net/profile/Amit-Kumar-538/research',
      category: 'profile',
    },
    {
      label: 'Web of Science',
      value: 'H-5240-2012',
      url: 'https://www.webofscience.com/wos/author/record/H-5240-2012',
      category: 'index',
    },
    {
      label: 'Scopus',
      value: '49863467600',
      url: 'https://www.scopus.com/inward/authorDetails.url?authorID=49863467600&partnerID=MN8TOARS',
      category: 'index',
    },
    {
      label: 'BHU Faculty Profile',
      value: 'FA001449',
      url: 'https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449',
      category: 'profile',
    },
    {
      label: 'Fulbright (USIEF) Profile',
      value: 'Fellow #12904',
      url: 'https://www.usief.org.in/scholar-profile/scholarprofiledetails.aspx?fellowid=12904',
      category: 'fellowship',
    },
    {
      label: 'Purdue FACAI Lab',
      value: 'Visiting Scholar',
      url: 'https://ag.purdue.edu/facai/team.html',
      category: 'lab',
    },
    {
      label: 'Frontiers Loop',
      value: '1519997',
      url: 'https://loop.frontiersin.org/people/1519997/overview',
      category: 'profile',
    },
  ],
  highlights: [
    {
      label: 'Indexed Citations',
      value: '5,055+',
      sublabel: 'Source: OpenAlex',
    },
    {
      label: 'h-index / i10',
      value: '40 / 97',
      sublabel: '2-yr mean: 5.62',
    },
    {
      label: 'Total Works',
      value: '185',
      sublabel: 'OpenAlex + BHU 2026',
    },
    {
      label: 'Cumulative Impact Factor',
      value: '~260',
      sublabel: '80+ journal articles (ORCID)',
    },
    {
      label: 'Grant Funding',
      value: '₹10.2 Cr+',
      sublabel: 'ISRO, MoEFCC & DBT',
    },
    {
      label: 'Peer Reviews',
      value: '80',
      sublabel: 'Across 40 journals',
    },
  ],
};
