export type VersionStatus = 'legacy' | 'production' | 'staging' | 'beta';

export interface VersionInfo {
  id: 'old' | 'new';
  versionNumber: string;
  name: string;
  tagline: string;
  url: string;
  status: VersionStatus;
  statusLabel: string;
  releaseDate: string;
  badgeColor: string;
  description: string;
  keyHighlights: string[];
  techStack: string[];
}

export type FeatureStatus = 'new' | 'upgraded' | 'redesigned' | 'retained' | 'deprecated';
export type FeatureImpact = 'high' | 'medium' | 'low';

export interface FeatureItem {
  id: string;
  category: string;
  name: string;
  description: string;
  oldVersionSpec: string;
  oldSupported: boolean;
  newVersionSpec: string;
  newSupported: boolean;
  status: FeatureStatus;
  impact: FeatureImpact;
  details?: string;
}

export interface FeatureCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface FeedbackEntry {
  id: string;
  preferredVersion: 'old' | 'new' | 'both';
  rating: number;
  category: string;
  comments: string;
  email?: string;
  createdAt: string;
}
