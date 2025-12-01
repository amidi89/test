import { mockApplications } from './mockData';
import { Application, ApiResponse, ApplicationStatus } from '../types';

const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

let applicationsStore: Application[] = [...mockApplications];

export const getApplications = async (): Promise<ApiResponse<Application[]>> => {
  await delay(300);
  return {
    data: applicationsStore
  };
};

export const getApplicationById = async (id: string | number): Promise<ApiResponse<Application>> => {
  await delay(300);
  const application = applicationsStore.find(app => app.id === parseInt(id.toString()));

  if (!application) {
    throw new Error(`Заявка с ID ${id} не найдена`);
  }

  return {
    data: application
  };
};

export const updateApplication = async (
  id: string | number,
  updates: Partial<Application>
): Promise<ApiResponse<Application>> => {
  await delay(300);

  const index = applicationsStore.findIndex(app => app.id === parseInt(id.toString()));

  if (index === -1) {
    throw new Error(`Заявка с ID ${id} не найдена`);
  }

  applicationsStore[index] = {
    ...applicationsStore[index],
    ...updates
  };

  return {
    data: applicationsStore[index]
  };
};

export const updateApplicationStatus = async (
  id: string | number,
  status: ApplicationStatus
): Promise<ApiResponse<Application>> => {
  await delay(300);

  const index = applicationsStore.findIndex(app => app.id === parseInt(id.toString()));

  if (index === -1) {
    throw new Error(`Заявка с ID ${id} не найдена`);
  }

  applicationsStore[index] = {
    ...applicationsStore[index],
    status
  };

  return {
    data: applicationsStore[index]
  };
};
