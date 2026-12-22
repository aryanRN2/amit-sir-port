export type ThemeMode = 'light' | 'dark';

export interface ExternalLinkItem {
  label: string;
  value?: string;
  url: string;
  category: 'profile' | 'index' | 'fellowship' | 'lab';
}

export interface ProfileData {
  name: string;
  honorific: string;
  designation: string;
  department: string;
  institute: string;
  university: string;
  location: string;
  postalAddress: string;
  phone?: string;
  primaryEmail: string;
  secondaryEmails: { label: string; email: string }[];
  photoUrl: string;
  photoFallback: string;
  tagline: string;
  shortAffiliation: string;
  bioParagraphs: string[];
  keywords: string[];
  identifiers: {
    facultyId: string;
    orcid: string;
    researcherId: string;
    scopusIds: string[];
    googleScholarId: string;
    openAlexId: string;
    loopProfileId: string;
    sciProfilesId: string;
  };
  links: ExternalLinkItem[];
  highlights: {
    label: string;
    value: string;
    sublabel: string;
  }[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  department?: string;
  location?: string;
  description?: string;
  current?: boolean;
  type: 'appointment' | 'fellowship' | 'education';
}

export interface ResearchPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  topics: string[];
  icon: 'satellite' | 'trees' | 'building' | 'shield' | 'cpu' | 'globe';
}

export interface SensorMission {
  name: string;
  agency: string;
  category: string;
  description: string;
}

export type FundingAgencyKey = 'ISRO' | 'MoEFCC' | 'DBT' | 'International' | 'Other';

export interface ResearchProject {
  id: string;
  title: string;
  agency: string;
  agencyKey: FundingAgencyKey;
  period: string;
  role: string;
  status: 'Active / Recent' | 'Completed';
  amount?: string;
  summary: string;
  tags: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  year: number;
  venue: string;
  type:
    | 'article'
    | 'book-chapter'
    | 'review'
    | 'book'
    | 'preprint'
    | 'conference-paper'
    | 'dataset'
    | 'editorial'
    | 'other';
  citedBy: number;
  doi: string | null;
  oaUrl: string | null;
  isOa: boolean;
  authors: string[];
  authorCount: number;
}

export interface YearlyMetric {
  year: number;
  works: number;
  citations: number;
}

export interface CoAuthorMetric {
  name: string;
  count: number;
}

export interface VenueMetric {
  name: string;
  count: number;
}

export interface EditedBook {
  title: string;
  publisher: string;
  year: string;
  editors: string;
  isbnPrint: string;
  isbnEbook?: string;
  url: string;
  description: string;
  tags: string[];
}

export interface EditorialRole {
  journal: string;
  publisher: string;
  role: string;
  section?: string;
  url?: string;
}

export interface PeerReviewVenue {
  count: number;
  journal: string;
  issn: string;
  publisher: string;
}

export interface SocietyMembership {
  organization: string;
  role: string;
  since: string;
  type: 'Life Member' | 'International Commission' | 'Global Network' | 'Advisory';
}

export interface CourseItem {
  title: string;
  level?: string;
  category: 'Core' | 'Applied & Lab' | 'Supervision';
  description: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  category: 'National' | 'International' | 'Fellowship' | 'Society';
  description: string;
}

export interface AdminExperienceItem {
  period?: string;
  role: string;
  organization: string;
  details?: string;
}

export interface ThesisSupervisionItem {
  name: string;
  degree: string;
  title: string;
  year: string;
  institution: string;
}
