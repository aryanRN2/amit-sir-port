import type { ResearchPillar, ResearchProject, SensorMission } from '../types';

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'rs-gis',
    title: 'Multi-Sensor Remote Sensing & GIS',
    subtitle: 'Optical · Hyperspectral · SAR',
    description:
      'Integrating satellite optical, airborne hyperspectral (AVIRIS-NG), geostationary (GISAT), and L & S-band synthetic aperture radar (NISAR-class) imagery for quantitative Earth observation.',
    topics: ['AVIRIS-NG Hyperspectral', 'L & S-Band SAR', 'GISAT Biophysical Retrieval', 'Sentinel-1/2 Fusion'],
    icon: 'satellite',
  },
  {
    id: 'forest-ecology',
    title: 'Forest Dynamics & Ecology',
    subtitle: 'Biodiversity · Biomass · Carbon',
    description:
      'Assessing global forest tree diversity, above-ground biomass (AGB), carbon sinks, invasive plant species, and climate-vegetation feedbacks through GFBI and LTEO observatories.',
    topics: ['Above-Ground Biomass', 'Invasive Plant Mapping', 'Mycorrhizal Symbioses', 'LTEO Permanent Plots'],
    icon: 'trees',
  },
  {
    id: 'urban-science',
    title: 'Urbanization & Landscape Transformation',
    subtitle: 'Morphology · UHI · Green Spaces',
    description:
      'Evaluating urban growth trajectories, 2D/3D urban morphologies, night-time light footprints, and the cooling capacity of urban green spaces across megacities and Himalayan towns.',
    topics: ['Cellular Automata Growth', 'Land Surface Temperature', 'Green Infrastructure', 'Night-Time Lights'],
    icon: 'building',
  },
  {
    id: 'hazard-risk',
    title: 'Hazard-Risk and Resilience',
    subtitle: 'Floods · Fires · Cyclones · Heatwaves',
    description:
      'Modelling extreme flood inundation, wildfire impacts on carbon sequestration, heatwave hazards, and compound disaster risk reduction using nature-based solutions in South Asian and Himalayan basins.',
    topics: ['Flood Inundation SAR', 'Wildfire Carbon Impact', 'Heatwave Projections', 'Nature-Based DRR'],
    icon: 'shield',
  },
  {
    id: 'geospatial-ai',
    title: 'Remote Sensing and AI / ML',
    subtitle: 'Deep Learning · Uncertainty · Scale',
    description:
      'Deploying machine learning and deep learning workflows over continental-scale forest inventories and satellite time series with explicit uncertainty quantification.',
    topics: ['Continental Tree Density', 'Uncertainty Quantification', 'Ensemble AGB Models', 'MCDM–AHP Spatial Models'],
    icon: 'cpu',
  },
  {
    id: 'climate-soil',
    title: 'Climate Change & Soil Processes',
    subtitle: 'Biogeographic Zones · Sustainability',
    description:
      'Tracking long-term precipitation shifts, warming anomalies, and soil-ecosystem interactions across forests and grasslands under India’s Climate Change Action Plan.',
    topics: ['Precipitation Shifts', 'Soil-Ecosystem Processes', 'Carbon Budgets', 'UN SDGs 13 & 15'],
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
];
