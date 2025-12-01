
import { useState, useEffect } from 'react';
import { getApplicationById, updateApplication, updateApplicationStatus } from '../api/applicationsApi';
import { Application, ApplicationStatus } from '../types';

interface UseApplicationReturn {
  application: Application | null;
  loading: boolean;
  error: string | null;
  updating: boolean;
  refetch: () => Promise<void>;
  updateApp: (updates: Partial<Application>) => Promise<Application>;
  changeStatus: (status: ApplicationStatus) => Promise<Application>;
}

export const useApplication = (id: string | undefined): UseApplicationReturn => {
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<boolean>(false);

  const fetchApplication = async (): Promise<void> => {
    if (!id) return;

    try {
      setLoading(true);
      setError(null);
      const response = await getApplicationById(id);
      setApplication(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchApplication();
    }
  }, [id]);

  const updateApp = async (updates: Partial<Application>): Promise<Application> => {
    if (!id) throw new Error('ID заявки не указан');

    try {
      setUpdating(true);
      const response = await updateApplication(id, updates);
      setApplication(response.data);
      return response.data;
    } catch (err) {
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  const changeStatus = async (status: ApplicationStatus): Promise<Application> => {
    if (!id) throw new Error('ID заявки не указан');

    try {
      setUpdating(true);
      const response = await updateApplicationStatus(id, status);
      setApplication(response.data);
      return response.data;
    } catch (err) {
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  return {
    application,
    loading,
    error,
    updating,
    refetch: fetchApplication,
    updateApp,
    changeStatus
  };
};
