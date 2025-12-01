import { Application, ApplicationTypesMap, ApplicationStatusesMap } from '../types';

export const mockApplications: Application[] = [
  {
    id: 1,
    createdAt: '2025-11-15T10:30:00Z',
    name: 'Ноутбук Dell XPS 15',
    type: 'purchase',
    status: 'pending',
    description: 'Необходим для работы отдела разработки'
  },
  {
    id: 2,
    createdAt: '2025-11-20T14:20:00Z',
    name: 'Офисный стол',
    type: 'repair',
    status: 'approved',
    description: 'Требуется ремонт столешницы'
  },
  {
    id: 3,
    createdAt: '2025-11-22T09:15:00Z',
    name: 'Принтер HP LaserJet',
    type: 'purchase',
    status: 'rejected',
    description: 'Для печати документов'
  },
  {
    id: 4,
    createdAt: '2025-11-25T16:45:00Z',
    name: 'Кресло офисное',
    type: 'replacement',
    status: 'pending',
    description: 'Замена старого кресла'
  },
  {
    id: 5,
    createdAt: '2025-11-28T11:00:00Z',
    name: 'Монитор Samsung 27"',
    type: 'purchase',
    status: 'approved',
    description: 'Дополнительный монитор для дизайнера'
  },
  {
    id: 6,
    createdAt: '2025-11-29T13:30:00Z',
    name: 'Клавиатура механическая',
    type: 'purchase',
    status: 'pending',
    description: 'Для программиста'
  },
  {
    id: 7,
    createdAt: '2025-11-30T08:20:00Z',
    name: 'Мышь беспроводная',
    type: 'replacement',
    status: 'approved',
    description: 'Замена неисправной мыши'
  },
  {
    id: 8,
    createdAt: '2025-12-01T10:00:00Z',
    name: 'Кондиционер офисный',
    type: 'repair',
    status: 'pending',
    description: 'Не работает охлаждение'
  }
];

export const applicationTypes: ApplicationTypesMap = {
  purchase: 'Закупка',
  repair: 'Ремонт',
  replacement: 'Замена'
};

export const applicationStatuses: ApplicationStatusesMap = {
  pending: 'На рассмотрении',
  approved: 'Одобрено',
  rejected: 'Отклонено'
};
