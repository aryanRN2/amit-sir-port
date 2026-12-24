import type {
  AdminExperienceItem,
  AwardItem,
  SocietyMembership,
  ThesisSupervisionItem,
  TimelineEntry,
} from '../types';

export const APPOINTMENTS: TimelineEntry[] = [
  {
    period: '2024 – Present',
    role: 'Professor (Full)',
    department: 'Department of Geography, Institute of Science',
    organization: 'Banaras Hindu University (BHU)',
    location: 'Varanasi, India',
    description:
      'Teaching and research in Remote Sensing & GIS, urban-forest landscape ecology, hazard-risk resilience, and geospatial AI/ML modelling.',
    current: true,
    type: 'appointment',
  },
  {
    period: '2024 – 2025',
    role: 'Fulbright-Nehru Visiting Scholar / Fellow',
    department: 'Dept. of Forestry & Natural Resources (FACAI Lab)',
    organization: 'Purdue University',
    location: 'West Lafayette, Indiana, USA',
    description:
      'Collaborated with Prof. Jingjing Liang’s Forest Advanced Computing and Artificial Intelligence Laboratory on global forest above-ground biomass, green cover dynamics, and ML modelling supporting UN SDGs 13 & 15.',
    type: 'fellowship',
  },
  {
    period: '2023 – 2024',
    role: 'Professor (Full)',
    department: 'Department of Geography',
    organization: 'Sikkim University',
    location: 'Gangtok, Sikkim, India',
    description:
      'Teaching and research advancing Eastern Himalayan hazard-risk assessment, high-altitude urban resilience, and ecological observation.',
    type: 'appointment',
  },
  {
    period: '2012 – 2023',
    role: 'Assistant Professor',
    department: 'Department of Geoinformatics',
    organization: 'Central University of Jharkhand',
    location: 'Ranchi, Jharkhand, India',
    description:
      'Over a decade of teaching, laboratory development, Ph.D. supervision (5 doctorates awarded), and PI leadership on major ISRO (SAC), DBT, and MoEFCC (LTEO) national Earth observation projects.',
    type: 'appointment',
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    period: '2008 – 2013',
    role: 'Ph.D. in Remote Sensing',
    department: 'Department of Remote Sensing',
    organization: 'Birla Institute of Technology (BIT), Mesra',
    location: 'Ranchi, Jharkhand, India',
    type: 'education',
  },
  {
    period: '2005',
    role: 'P.G. Diploma in Remote Sensing & GIS',
    department: 'Urban & Regional Planning',
    organization: 'Indian Institute of Remote Sensing (IIRS), ISRO',
    location: 'Dehradun, Uttarakhand, India',
    type: 'education',
  },
  {
    period: '2004',
    role: 'Post Graduation',
    department: 'Geography',
    organization: 'Patna University',
    location: 'Patna, Bihar, India',
    type: 'education',
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: '2025',
    title: 'P.R. Pisharoty Memorial Award',
    organization: 'Indian Society of Remote Sensing (ISRS)',
    category: 'National',
    description:
      'Prestigious national honor recognizing distinguished contributions to remote sensing, Earth observation, and geospatial sciences in India.',
  },
  {
    year: '2024',
    title: 'Prof. B. Hema Malini Eminent Geographer’s Award 2024',
    organization: 'National Association of Geographers, India (NAGI)',
    category: 'National',
    description:
      'Conferred by NAGI for sustained scholarly excellence and impact in geography and environmental sustainability.',
  },
  {
    year: '2024',
    title: 'Postdoctoral Supplementary Travel Award',
    organization: 'Purdue University, USA',
    category: 'International',
    description:
      'Recognized to present collaborative Earth observation and global forest biodiversity research at international forums.',
  },
  {
    year: '2023',
    title: 'Fulbright-Nehru Academic & Professional Excellence Fellowship',
    organization: 'USIEF, New Delhi',
    category: 'Fellowship',
    description:
      'Awarded to conduct collaborative global forest dynamics and biomass research at Purdue University, West Lafayette, USA (Fellow ID: 12904).',
  },
  {
    year: '2022',
    title: 'Research Award',
    organization: 'Central University of Jharkhand',
    category: 'National',
    description:
      'Conferred by the Central University of Jharkhand in recognition of distinguished research excellence and scholarly output.',
  },
  {
    year: '2022',
    title: 'Fellow Award',
    organization: 'Society for Science of Climate Change and Sustainable Environment (SSCE), New Delhi',
    category: 'Society',
    description:
      'Elected Fellow for significant contributions to climate change science, ecosystem monitoring, and environmental sustainability.',
  },
  {
    year: '2020',
    title: 'Young Scientist Award',
    organization: 'Society for Science of Climate Change and Sustainable Environment (SSCE), New Delhi',
    category: 'Society',
    description:
      'Recognized as an emerging leader applying geospatial technologies to climate and landscape ecology research.',
  },
  {
    year: '2017',
    title: 'SERB International Travel Support (ITS) Grant',
    organization: 'Science and Engineering Research Board (SERB), Govt. of India',
    category: 'International',
    description:
      'Awarded national travel support to present collaborative forest biodiversity research at the GFBI–FECS Joint Symposium (September 2017).',
  },
];

export const MEMBERSHIPS: SocietyMembership[] = [
  {
    organization: 'Indian Society of Remote Sensing (ISRS), Varanasi Chapter',
    role: 'President',
    since: '2026',
    type: 'Advisory',
  },
  {
    organization: 'American Geophysical Union (AGU), USA',
    role: 'Member',
    since: '2024',
    type: 'Global Network',
  },
  {
    organization: 'IUCN Commission on Ecosystem Management (IUCN-CEM), South Asia',
    role: 'Commission Member',
    since: '2017 / 2021',
    type: 'International Commission',
  },
  {
    organization: 'Global Forest Biodiversity Initiative (GFBI), USA',
    role: 'Contributor & Member',
    since: '2017',
    type: 'Global Network',
  },
  {
    organization: 'Global Land Programme (GLP)',
    role: 'Network Researcher',
    since: 'Active',
    type: 'Global Network',
  },
  {
    organization: 'Indian Society of Remote Sensing (ISRS), Dehradun',
    role: 'Life Member',
    since: '2005',
    type: 'Life Member',
  },
  {
    organization: 'National Association of Geographers, India (NAGI)',
    role: 'Life Member',
    since: '2016',
    type: 'Life Member',
  },
  {
    organization: 'Indian Society of Geomatics (ISG), SAC Ahmedabad',
    role: 'Life Member',
    since: '2017',
    type: 'Life Member',
  },
  {
    organization: 'International Society of Environmental Botanists (ISEB)',
    role: 'Life Member',
    since: '2020',
    type: 'Life Member',
  },
  {
    organization: 'National Geographical Society of India, Varanasi',
    role: 'Life Member',
    since: '2026',
    type: 'Life Member',
  },
  {
    organization: 'Indian National Cartographic Association (INCA)',
    role: 'Life Member',
    since: '2026',
    type: 'Life Member',
  },
  {
    organization: 'International Society for Tropical Ecology',
    role: 'Life Member',
    since: '2026',
    type: 'Life Member',
  },
];

export const THESIS_SUPERVISION: ThesisSupervisionItem[] = [
  {
    name: 'Manjari Upreti',
    degree: 'Doctorate (Ph.D.)',
    title:
      'Urban ecological hazard-risk assessment through analyzing local climate zones and landscape modeling of green spaces',
    year: '2025',
    institution: 'Central University of Jharkhand, Ranchi',
  },
  {
    name: 'Gajendra Kumar',
    degree: 'Doctorate (Ph.D.)',
    title:
      'Long-term Response of Climate Change on Forest Fire Susceptibility and Forest Dynamics in Pachmarhi Biosphere Reserve, Central India using Geoinformatics',
    year: '2024',
    institution: 'Central University of Jharkhand, Ranchi',
  },
  {
    name: 'B.S.P.C. Kishore',
    degree: 'Doctorate (Ph.D.)',
    title:
      'Mapping and Quantitative Assessment of Forests in Changing Climatic Scenario: A Case Study in Parts of Nilgiri Biosphere Reserve',
    year: '2024',
    institution: 'Central University of Jharkhand, Ranchi',
  },
  {
    name: 'Diksha',
    degree: 'Doctorate (Ph.D.)',
    title:
      'Evaluating Urban Growth, Hazard-Risk and Resilience in Major Urban Centers in Himalayas using Geoinformatics',
    year: '2023',
    institution: 'Central University of Jharkhand, Ranchi',
  },
  {
    name: 'Tauseef Ahmad',
    degree: 'Doctorate (Ph.D.)',
    title:
      'Geoinformatics based flood hazard and risk assessment in Kashmir valley (Jammu & Kashmir), India',
    year: '2021',
    institution: 'Central University of Jharkhand, Ranchi',
  },
];

export const ADMIN_AND_ADVISORY: AdminExperienceItem[] = [
  {
    period: '2026 – Present',
    role: 'Member, Fulbright Campus Representative',
    organization: 'Banaras Hindu University',
  },
  {
    period: '2025 – Present',
    role: 'Member Secretary, Teacher’s Council',
    organization: 'Department of Geography, BHU',
  },
  {
    period: '2025 – Present',
    role: 'Convener, Departmental Website Updation Committee',
    organization: 'Department of Geography, BHU',
  },
  {
    period: '2025 – 2026',
    role: 'Coordinator, Nurturing Life Skill Cell',
    organization: 'Institute of Science, BHU',
    details: 'Workshops and events developing life skills for UG, PG, and Ph.D. students.',
  },
  {
    period: '2025 – 2026',
    role: 'Convener, Time Table Committee (Odd Semester 2025)',
    organization: 'Department of Geography, BHU',
  },
  {
    period: '2025',
    role: 'Additional Superintendent (End Semester UG Exam)',
    organization: 'Institute of Science, BHU',
  },
  {
    period: '2020 – 2023',
    role: 'Coordinator, Department of Geoinformatics',
    organization: 'Central University of Jharkhand',
    details: 'Led administrative, academic, and research functioning in the department.',
  },
  {
    period: '2020 – 2023',
    role: 'Technical Cell In-Charge',
    organization: 'Central University of Jharkhand',
    details: 'Strengthening university ICT infrastructure and Samarth ERP implementation.',
  },
  {
    period: '2018 – 2023',
    role: 'Member, Permanent Campus Development Committee',
    organization: 'Central University of Jharkhand',
  },
  {
    period: '2017 – 2021',
    role: 'Member, Internal Quality Assurance Cell (IQAC)',
    organization: 'Central University of Jharkhand',
  },
  {
    period: '2016 – 2023',
    role: 'Honorary External Expert Member, Research Advisory Committee',
    organization: 'Institute of Forest Productivity (IFP), Ranchi',
    details: 'External scientific advisory on forest productivity and geospatial monitoring.',
  },
  {
    period: '2016 – 2022',
    role: 'Member, Unnat Bharat Abhiyan',
    organization: 'Central University of Jharkhand',
  },
  {
    period: '2016',
    role: 'Deputy Superintendent, CUCET 2017 Exam (Ranchi Centre)',
    organization: 'Central University of Jharkhand',
  },
];
