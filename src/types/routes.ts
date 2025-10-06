// Route related types
export interface RouteParams {
  readonly projectId: string;
}

export type RoutePathname = '/' | '/project/:projectId' | '/nextcloud' | '/proxmox' | '/note' | '*';

export interface NavigationItem {
  readonly label: string;
  readonly path: string;
  readonly exact?: boolean;
}

export interface BreadcrumbItem {
  readonly label: string;
  readonly path?: string;
  readonly isActive?: boolean;
}

// Project route mappings
export const PROJECT_ROUTES = {
  nextcloud: '/nextcloud',
  proxmox: '/proxmox',
  note: '/note',
  home: '/'
} as const;

export type ProjectRouteKey = keyof typeof PROJECT_ROUTES;