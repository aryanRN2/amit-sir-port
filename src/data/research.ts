import type { ResearchPillar, ResearchProject, SensorMission } from '../types';

export interface ResearchNetwork {
  name: string;
  role: string;
  scope: string;
  url?: string;
}

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'rs-gis',
    title: 'Multi-Sensor Remote Sensing & GIS',
    subtitle: 'Optical · Hyperspectral · SAR · InSAR',
    description:
      'Integrating satellite optical (Sentinel-2, Landsat, MODIS), airborne hyperspectral (AVIRIS-NG), geostationary (GISAT), LiDAR, and L & S-band synthetic aperture radar / InSAR imagery in Google Earth Engine for quantitative Earth observation.',
    topics: ['AVIRIS-NG Hyperspectral', 'L & S-Band SAR & PSInSAR', 'GISAT Biophysical Retrieval', 'Sentinel-1/2, Landsat & LiDAR'],
    icon: 'satellite',
  },
  {
    id: 'forest-ecology',
    title: 'Forest Dynamics & Ecology',
    subtitle: 'Biodiversity · Biomass · Phenology · Carbon',
    description:
      'Assessing global and tropical forest tree diversity, above-ground biomass (AGB), phenological shifts, carbon sinks, and invasive flora (Lantana camara, Chromolaena odorata) across GFBI, LTEO, Nilgiri, Pachmarhi, and Palamau landscapes.',
    topics: ['Above-Ground Biomass', 'Invasive Flora Mapping', 'Phenological Shifts', 'Mycorrhizal Symbioses & LTEO'],
    icon: 'trees',
  },
  {
    id: 'urban-science',
    title: 'Urbanization & Landscape Transformation',
    subtitle: 'Morphology · LCZ · UHI · Vertical Growth',
    description:
      'Evaluating spatio-temporal urban growth, vertical expansion (PSInSAR), 2D/3D urban morphologies, Local Climate Zones (LCZ), night-time lights, and green-space cooling across Delhi-NCR, Kolkata, Kathmandu, Ranchi, Patna, and Himalayan towns.',
    topics: ['Cellular Automata Growth', 'Local Climate Zones (LCZ)', 'Land Surface Temperature', 'PSInSAR Vertical Expansion'],
    icon: 'building',
  },
  {
    id: 'hazard-risk',
    title: 'Hazard-Risk and Resilience',
    subtitle: 'Floods · Fires · Earthquakes · Heatwaves',
    description:
      'Modelling extreme floods (Kashmir, Kerala, Kosi, Brahmaputra & Kaziranga National Park), wildfire carbon impacts, seismic/earthquake deformation (Kathmandu & NE India), tropical cyclones, heatwaves, and COVID-19 environmental shifts using nature-based solutions.',
    topics: ['Flood Inundation SAR', 'Wildfire Carbon Impact', 'Seismic & Cyclone Risk', 'Heatwaves & Nature-Based DRR'],
    icon: 'shield',
  },
  {
    id: 'geospatial-ai',
    title: 'Remote Sensing and AI / ML',
    subtitle: 'Deep Learning · GEE · Uncertainty · Scale',
    description:
      'Deploying machine learning, deep learning, and cloud workflows (Google Earth Engine) over continental-scale forest inventories and satellite time series with explicit uncertainty quantification.',
    topics: ['Continental Tree Density', 'Uncertainty Quantification', 'Ensemble AGB Models', 'Google Earth Engine & MCDM–AHP'],
    icon: 'cpu',
  },
  {
    id: 'climate-soil',
    title: 'Climate Change & Soil Processes',
    subtitle: 'Biogeographic Zones · Cryosphere · SDGs',
    description:
      'Tracking long-term precipitation shifts, warming anomalies, wildfire–carbon feedbacks, glacial/cryosphere studies, and soil-ecosystem interactions across forests and grasslands under India’s Climate Change Action Plan.',
    topics: ['Precipitation Shifts', 'Soil-Ecosystem Processes', 'Carbon Budgets & Fire Feedbacks', 'UN SDGs 13 & 15'],
    icon: 'globe',
  },
];

export const SENSOR_MISSIONS: SensorMission[] = [
  {
    name: 'NISAR / Airborne L & S-Band SAR',
    agency: 'NASA–ISRO / SAC',
    category: 'Synthetic Aperture Radar',
    description: 'Biomass retrieval, flood inundation mapping, and structural geological prognostication.',
  },
  {
    name: 'AVIRIS-NG Hyperspectral',
    agency: 'NASA–ISRO / SAC',
    category: 'Airborne Imaging Spectroscopy',
    description: 'Fine-scale mapping of forest communities, plant health, and invasive species.',
  },
  {
    name: 'GISAT Geostationary Mission',
    agency: 'ISRO / SAC',
    category: 'Optical Earth Observation',
    description: 'Retrieval of forest biophysical parameters and gross primary productivity.',
  },
  {
    name: 'LTEO Programme',
    agency: 'MoEFCC · IISc Bengaluru',
    category: 'National Observatory Network',
    description: 'Multi-decadal monitoring of forest dynamics and soil processes across biogeographic zones.',
  },
  {
    name: 'Sentinel-1/2, Landsat & MODIS',
    agency: 'ESA · NASA / USGS',
    category: 'Multi-Spectral & SAR Time Series',
    description: 'Long-term land-cover dynamics, surface temperature, urban growth, and PSInSAR deformation.',
  },
  {
    name: 'Google Earth Engine & LiDAR',
    agency: 'Cloud EO · Active Canopy Sensing',
    category: 'Planetary-Scale Computing',
    description: 'Continental-scale canopy height, deep-learning tree density, and ensemble biomass workflows.',
  },
];

export const RESEARCH_NETWORKS: ResearchNetwork[] = [
  {
    name: 'Purdue University — FACAI Lab',
    role: 'Fulbright-Nehru Visiting Scholar',
    scope: 'West Lafayette, USA · Global forest AI',
    url: 'https://ag.purdue.edu/facai/team.html',
  },
  {
    name: 'Global Forest Biodiversity Initiative (GFBI)',
    role: 'Contributor & Member',
    scope: 'USA · Global tree diversity consortia',
  },
  {
    name: 'Global Land Programme (GLP)',
    role: 'Network Researcher',
    scope: 'International · Land-system science',
  },
  {
    name: 'IUCN Commission on Ecosystem Management',
    role: 'Commission Member',
    scope: 'South Asia · Ecosystem resilience',
  },
  {
    name: 'American Geophysical Union (AGU)',
    role: 'Member',
    scope: 'USA · Earth & space sciences',
  },
  {
    name: 'Indian Society of Remote Sensing (ISRS)',
    role: 'President, Varanasi Chapter',
    scope: 'India · Geospatial community',
    url: 'https://www.isrs-india.org/',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'isro-wildfire-2026',
    title:
      'Wildfire Impacts on Forest Productivity and Carbon Sequestration Potential in Tropical Forests of Central India',
    agency: 'Space Applications Centre (SAC), Ahmedabad (ISRO)',
    agencyKey: 'ISRO',
    period: '2026 – 2029',
    role: 'Principal Investigator',
    status: 'Active / Recent',
    amount: '₹47.34 Lakh',
    summary:
      'Quantifying multi-year wildfire disturbances and their cascading impacts on tropical forest primary productivity and carbon sequestration capacity in Central India.',
    tags: ['Wildfire', 'Carbon Sequestration', 'Forest Productivity', 'SAC ISRO'],
  },
  {
    id: 'lteo-forest',
    title:
      'All-India coordinating R&D project: Monitoring forest structure and dynamics in relation to climate change across different biogeographic zones of India (LTEO Programme)',
    agency: 'MoEFCC, GoI · Coordinated by IISc, Bengaluru',
    agencyKey: 'MoEFCC',
    period: '2020 – 2025',
    role: 'All-India Coordinating Investigator',
    status: 'Active / Recent',
    amount: '₹374.00 Lakh',
    summary:
      'Pan-India Long-Term Ecological Observatories project tracking multi-zone forest structure, phenology, and climate-driven ecological dynamics under the Climate Change Action Plan.',
    tags: ['LTEO', 'Forest Structure', 'IISc Bengaluru', 'Climate Action Plan'],
  },
  {
    id: 'lteo-soil',
    title:
      'All-India coordinating R&D project: Long-term monitoring of soil processes in forests and grasslands (LTEO Programme)',
    agency: 'MoEFCC, GoI · Coordinated by IISc, Bengaluru',
    agencyKey: 'MoEFCC',
    period: '2020 – 2025',
    role: 'All-India Coordinating Investigator',
    status: 'Active / Recent',
    amount: '₹319.00 Lakh',
    summary:
      'Pan-India Long-Term Ecological Observatories project studying long-term soil processes across forest and grassland biomes under climate change.',
    tags: ['LTEO', 'Soil Processes', 'IISc Bengaluru', 'Grasslands'],
  },
  {
    id: 'dbt-plant-mp',
    title:
      'Mapping and Quantitative Assessment of Plant Resources and its Distribution in Madhya Pradesh, Central India',
    agency: 'Department of Biotechnology (DBT), GoI',
    agencyKey: 'DBT',
    period: '2017 – 2022',
    role: 'Principal Investigator',
    status: 'Completed',
    amount: '₹212.26 Lakh',
    summary:
      'Generated geospatial baseline bioresource databases and quantitative distribution assessments across tropical forest landscapes of Central India.',
    tags: ['Bioresources', 'Plant Diversity', 'DBT', 'Central India'],
  },
  {
    id: 'isro-agb-sar',
    title:
      'Monitoring spatio-temporal dynamics of Above Ground Biomass in forest ecosystems using Airborne L & S band SAR images',
    agency: 'Space Applications Centre (SAC), Ahmedabad (ISRO)',
    agencyKey: 'ISRO',
    period: '2017 – 2021',
    role: 'Principal Investigator',
    status: 'Completed',
    amount: '₹24.30 Lakh',
    summary:
      'Dual-frequency airborne synthetic aperture radar (NISAR precursor) campaign estimating forest above-ground biomass and carbon stock dynamics.',
    tags: ['Airborne SAR', 'L & S-Band', 'Above-Ground Biomass', 'NISAR'],
  },
  {
    id: 'isro-gisat',
    title:
      'Retrieval of biophysical parameters and estimation of gross primary productivity in Indian forests using GISAT',
    agency: 'Space Applications Centre (SAC), Ahmedabad (ISRO)',
    agencyKey: 'ISRO',
    period: '2017 – 2020',
    role: 'Principal Investigator',
    status: 'Completed',
    amount: '₹22.40 Lakh',
    summary:
      'Developed retrieval frameworks for forest biophysical parameters and gross primary productivity (GPP) tailored for India’s geostationary imaging satellite.',
    tags: ['GISAT', 'GPP', 'Biophysical Parameters', 'Geostationary'],
  },
  {
    id: 'isro-aviris-invasive',
    title:
      'Monitoring and Mapping of Forest Communities with special reference to Invasive Plant Species using AVIRIS-NG',
    agency: 'Space Applications Centre (SAC), Ahmedabad (ISRO)',
    agencyKey: 'ISRO',
    period: '2016 – 2020',
    role: 'Principal Investigator',
    status: 'Completed',
    amount: '₹20.50 Lakh',
    summary:
      'Utilized NASA–ISRO AVIRIS-NG airborne hyperspectral imagery for spectral discrimination of invasive flora and community-level ecological mapping.',
    tags: ['AVIRIS-NG', 'Hyperspectral', 'Invasive Species', 'Forest Communities'],
  },
  {
    id: 'isro-flood-sar',
    title: 'Flood prognosis and inundation mapping using Airborne SAR (L-band) images',
    agency: 'Space Applications Centre (SAC), ISRO (ORCID Record)',
    agencyKey: 'ISRO',
    period: '2018 – 2021',
    role: 'Principal Investigator',
    status: 'Completed',
    summary:
      'All-weather radar-based flood extent extraction, inundation risk zonation, and hydrological impact modelling for vulnerable floodplains.',
    tags: ['L-Band SAR', 'Flood Prognosis', 'Inundation Mapping', 'DRR'],
  },
  {
    id: 'isro-singhbhum',
    title:
      'Detailed lithological, structural and geomorphological mapping and modelling for mineral prognostication in parts of Singhbhum Shear Zone, Jharkhand, India using Airborne L & S bands SAR images',
    agency: 'Space Applications Centre (SAC), ISRO (ORCID Record)',
    agencyKey: 'ISRO',
    period: '2018 – 2020',
    role: 'Principal Investigator',
    status: 'Completed',
    summary:
      'Applied polarimetric L & S-band SAR signatures to delineate structural lineaments, geomorphology, and mineral potential zones in the Singhbhum Shear Zone.',
    tags: ['SAR Polarimetry', 'Geomorphology', 'Singhbhum Shear Zone'],
  },
  {
    id: 'isro-sholayar',
    title:
      'Airborne Hyperspectral data for forest health and Biomass Estimation in Sholayar RF, Kerala',
    agency: 'Space Applications Centre (SAC), ISRO (ORCID Record)',
    agencyKey: 'ISRO',
    period: '2017 – 2020',
    role: 'Principal Investigator',
    status: 'Completed',
    summary:
      'Evaluated tropical Western Ghats forest health indicators and above-ground biomass using narrow-band airborne imaging spectroscopy.',
    tags: ['AVIRIS-NG', 'Forest Health', 'Western Ghats', 'Biomass'],
  },
  {
    id: 'cwc-jharkhand-water',
    title:
      'Rural Drinking Water Supply, Solar-Powered Piped Water, Rainwater Harvesting & Abandoned Stone Mine Pit Reclamation (Jharkhand Pilot)',
    agency: 'Columbia Water Center, Columbia University, New York',
    agencyKey: 'International',
    period: '2013 – 2014',
    role: 'Principal Investigator',
    status: 'Completed',
    summary:
      'Multi-purpose R&D pilot (including Sanga Village, Ranchi) evaluating sustainable low-cost solar-powered piped drinking water, rainwater harvesting, and reclaiming water stored in abandoned stone mine/quarry pits for rural communities.',
    tags: ['Columbia Water Center', 'Solar Water', 'Rainwater Harvesting', 'Rural Jharkhand'],
  },
];
