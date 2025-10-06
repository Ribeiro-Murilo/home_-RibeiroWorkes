// Project related types
export interface Project {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly link: string;
  readonly features: readonly string[];
  readonly icon: string;
  readonly category?: ProjectCategory;
  readonly status?: ProjectStatus;
}

export type ProjectCategory = 'cloud' | 'infrastructure' | 'development' | 'monitoring' | 'NoteInfo';

export type ProjectStatus = 'active' | 'maintenance' | 'beta' | 'deprecated';

// Component props interfaces
export interface ProjectCardProps {
  readonly project: Project;
  readonly className?: string;
}

export interface HeaderProps {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly className?: string;
}

export interface FooterProps {
  readonly className?: string;
}

// Infrastructure information types
export interface InfrastructureInfo {
  readonly server: string;
  readonly dns: string;
  readonly access: string;
  readonly domains: readonly Domain[];
}

export interface Domain {
  readonly name: string;
  readonly url: string;
  readonly service: string;
}

export interface TechnologyInfo {
  readonly name: string;
  readonly description: string;
  readonly category: 'frontend' | 'backend' | 'infrastructure' | 'devops' | 'NoteInfo';
}

export interface NoteInfo {
  readonly name: string;
  readonly description: string;
  readonly category: 'NoteInfo';
}


// Utility types for better type safety
export type ThemeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

export type ResponsiveSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Common component props
export interface BaseComponentProps {
  readonly className?: string;
  readonly id?: string;
  readonly 'data-testid'?: string;
}

// React children prop helper
export interface WithChildren {
  readonly children: React.ReactNode;
}

// Loading states
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Contact information
export interface ContactInfo {
  readonly type: 'email' | 'github' | 'linkedin' | 'website';
  readonly label: string;
  readonly value: string;
  readonly url: string;
}

// Export route types
export * from './routes';