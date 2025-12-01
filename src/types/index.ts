export type ApplicationType = 'purchase' | 'repair' | 'replacement';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface Application {
  id: number;
  createdAt: string;
  name: string;
  type: ApplicationType;
  status: ApplicationStatus;
  description: string;
}

export interface ApplicationTypesMap {
  [key: string]: string;
}

export interface ApplicationStatusesMap {
  [key: string]: string;
}

export interface ApplicationFilters {
  type?: ApplicationType;
  status?: ApplicationStatus;
  dateRange?: {
    start: string;
    end: string;
  } | null;
}

export interface ApiResponse<T> {
  data: T;
}

export interface ApplicationUpdateForm {
  name: string;
  description: string;
}

