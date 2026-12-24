interface OrgMatch {
  src?: string;
  monogram: string;
  label: string;
}

const ORG_RULES: { match: string[]; info: OrgMatch }[] = [
  { match: ['banaras hindu university', 'bhu'], info: { src: '/logos/bhu.png', monogram: 'BHU', label: 'Banaras Hindu University' } },
  { match: ['purdue'], info: { src: '/logos/purdue.png', monogram: 'PU', label: 'Purdue University' } },
  { match: ['central university of jharkhand', 'cuj'], info: { src: '/logos/cuj.png', monogram: 'CUJ', label: 'Central University of Jharkhand' } },
  { match: ['sikkim university'], info: { monogram: 'SU', label: 'Sikkim University' } },
  { match: ['birla institute of technology', 'bit'], info: { src: '/logos/bit-mesra.png', monogram: 'BIT', label: 'BIT Mesra' } },
  { match: ['indian institute of remote sensing', 'iirs'], info: { src: '/logos/isro.png', monogram: 'IIRS', label: 'IIRS / ISRO' } },
  { match: ['patna university'], info: { monogram: 'PU', label: 'Patna University' } },
  { match: ['space applications centre', 'isro'], info: { src: '/logos/isro.png', monogram: 'ISRO', label: 'ISRO / SAC' } },
  { match: ['nasa'], info: { src: '/logos/nasa.png', monogram: 'NASA', label: 'NASA' } },
  { match: ['iisc', 'indian institute of science'], info: { src: '/logos/iisc.png', monogram: 'IISc', label: 'IISc Bengaluru' } },
  { match: ['moefcc', 'ministry of environment'], info: { monogram: 'MoEF', label: 'MoEFCC, GoI' } },
  { match: ['department of biotechnology', 'dbt'], info: { monogram: 'DBT', label: 'DBT, GoI' } },
  { match: ['fulbright', 'usief'], info: { src: '/logos/fulbright.png', monogram: 'USIEF', label: 'Fulbright / USIEF' } },
  { match: ['elsevier'], info: { src: '/logos/elsevier.png', monogram: 'ELS', label: 'Elsevier' } },
  { match: ['springer'], info: { src: '/logos/springer.png', monogram: 'SN', label: 'Springer Nature' } },
  { match: ['frontiers'], info: { src: '/logos/frontiers.png', monogram: 'FR', label: 'Frontiers' } },
  { match: ['iucn'], info: { src: '/logos/iucn.png', monogram: 'IUCN', label: 'IUCN' } },
  { match: ['american geophysical union', 'agu'], info: { src: '/logos/agu.png', monogram: 'AGU', label: 'AGU' } },
  { match: ['indian society of remote sensing', 'isrs'], info: { src: '/logos/isrs.png', monogram: 'ISRS', label: 'ISRS' } },
  { match: ['national association of geographers', 'nagi'], info: { monogram: 'NAGI', label: 'NAGI' } },
  { match: ['indian society of geomatics', 'isg'], info: { monogram: 'ISG', label: 'ISG' } },
  { match: ['ssce', 'climate change and sustainable'], info: { monogram: 'SSCE', label: 'SSCE' } },
  { match: ['global forest biodiversity', 'gfbi'], info: { monogram: 'GFBI', label: 'GFBI' } },
  { match: ['global land programme', 'glp'], info: { monogram: 'GLP', label: 'GLP' } },
  { match: ['environmental botanists', 'iseb'], info: { monogram: 'ISEB', label: 'ISEB' } },
  { match: ['national geographical society', 'ngsi'], info: { monogram: 'NGSI', label: 'NGSI' } },
  { match: ['cartographic association', 'inca'], info: { monogram: 'INCA', label: 'INCA' } },
  { match: ['tropical ecology', 'iste'], info: { monogram: 'ISTE', label: 'ISTE' } },
  { match: ['institute of forest productivity', 'ifp'], info: { monogram: 'IFP', label: 'IFP Ranchi' } },
  { match: ['columbia water', 'columbia university'], info: { monogram: 'CU', label: 'Columbia University' } },
  { match: ['serb', 'science and engineering research'], info: { monogram: 'SERB', label: 'SERB, GoI' } },
  { match: ['esa', 'european space'], info: { monogram: 'ESA', label: 'ESA / NASA' } },
  { match: ['google earth engine', 'cloud eo'], info: { monogram: 'GEE', label: 'Google Earth Engine' } },
];

export function resolveOrgLogo(name: string): OrgMatch | null {
  const lower = name.toLowerCase();
  for (const rule of ORG_RULES) {
    if (rule.match.some((m) => lower.includes(m))) {
      return rule.info;
    }
  }
  return null;
}

interface OrgLogoProps {
  name: string;
  size?: 'sm' | 'md';
}

export function OrgLogo({ name, size = 'sm' }: OrgLogoProps) {
  const info = resolveOrgLogo(name);
  if (!info) return null;

  const boxClass = size === 'md' ? 'h-8 w-8' : 'h-6 w-6';
  const textClass = size === 'md' ? 'text-[10px]' : 'text-[9px]';

  if (info.src) {
    return (
      <img
        src={info.src}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className={`${boxClass} shrink-0 object-contain`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${boxClass} inline-flex shrink-0 items-center justify-center border border-[var(--rule)] font-mono ${textClass} leading-none tracking-tight text-[var(--muted)]`}
    >
      {info.monogram.slice(0, 4)}
    </span>
  );
}
