export type ProfileId = 'recruiter' | 'developer' | 'founder' | 'browser';

export type RowKey =
  | 'continueWatching'
  | 'featuredProjects'
  | 'trendingSkills'
  | 'behindTheScenes'
  | 'comingSoon'
  | 'aboutCreator';

export type ItemKind = 'project' | 'skill' | 'story' | 'comingSoon' | 'about';

export interface EpisodeItem {
  number: number;
  title: string;
  duration: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  rowKey: RowKey;
  kind: ItemKind;
  title: string;
  subtitle?: string;
  logline: string;
  matchBadge: string;
  yearOrStatus: string;
  tags: string[];
  genres: string[];
  cast: string[];
  roles?: string[];
  liveUrl?: string;
  codeUrl?: string;
  explainerUrl?: string;
  explainerLabel?: string;
  demoUrl?: string;
  demoLabel?: string;
  videoUrl: string;
  thumbnailUrl: string;
  progressPercent?: number;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  accentLabel: string;
  episodes?: EpisodeItem[];
  episodesSubtitle?: string;
  relatedIds?: string[];
  isTrailer?: boolean;
}

export interface RowConfig {
  key: RowKey;
  title: string;
  subtitle: string;
}

export interface ViewerProfile {
  id: ProfileId;
  name: string;
  shortLabel: string;
  greeting: string;
  landingFocus: string;
  heroTagline: string;
  featuredProjectId: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  rowOrder: RowKey[];
}

export interface CreatorInfo {
  brandName: string;
  brandPrefix: string;
  brandSuffix: string;
  fullName: string;
  headline: string;
  degreeLabel: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
}
