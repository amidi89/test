import { useMemo } from 'react';
import dayjs from 'dayjs';
import { Application, ApplicationFilters } from '../types';

export const useFilteredApplications = (
  applications: Application[],
  filters: ApplicationFilters
): Application[] => {
  return useMemo(() => {
    return applications.filter(app => {
      if (filters.type && app.type !== filters.type) {
        return false;
      }

      if (filters.status && app.status !== filters.status) {
        return false;
      }

      if (filters.dateRange) {
        const appDate = dayjs(app.createdAt);
        const startDate = dayjs(filters.dateRange.start);
        const endDate = dayjs(filters.dateRange.end);

        if (appDate.isBefore(startDate, 'day') || appDate.isAfter(endDate, 'day')) {
          return false;
        }
      }

      return true;
    });
  }, [applications, filters]);
};

