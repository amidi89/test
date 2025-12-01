import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Tag, Typography, Alert } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { useApplications } from '../hooks/useApplications';
import { useFilteredApplications } from '../hooks/useFilteredApplications';
import ApplicationsFilter from '../components/ApplicationsFilter';
import { applicationTypes, applicationStatuses } from '../api/mockData';
import { Application, ApplicationFilters, ApplicationStatus } from '../types';
import '../styles/ApplicationsList.scss';

const { Title } = Typography;

const ApplicationsList: React.FC = () => {
  const navigate = useNavigate();
  const { applications, loading, error } = useApplications();
  const [filters, setFilters] = useState<ApplicationFilters>({});

  const filteredApplications = useFilteredApplications(applications, filters);

  const handleFilter = (newFilters: ApplicationFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilter = () => {
    setFilters({});
  };

  const getStatusColor = (status: ApplicationStatus): string => {
    const colors: Record<ApplicationStatus, string> = {
      pending: 'blue',
      approved: 'green',
      rejected: 'red'
    };
    return colors[status] || 'default';
  };

  const columns: ColumnsType<Application> = [
    {
      title: '№',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'Дата создания',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (date: string) => dayjs(date).format('DD.MM.YYYY HH:mm'),
      sorter: (a, b) => dayjs(a.createdAt).unix() - dayjs(b.createdAt).unix(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Наименование изделия',
      dataIndex: 'name',
      key: 'name',
      ellipsis: true,
    },
    {
      title: 'Тип заявки',
      dataIndex: 'type',
      key: 'type',
      width: 150,
      render: (type: string) => applicationTypes[type] || type,
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      width: 180,
      render: (status: ApplicationStatus) => (
        <Tag color={getStatusColor(status)}>
          {applicationStatuses[status] || status}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      width: 150,
      fixed: 'right',
      render: (_: any, record: Application) => (
        <Button
          type="primary"
          icon={<EyeOutlined />}
          onClick={() => navigate(`/application/${record.id}`)}
        >
          Открыть
        </Button>
      ),
    },
  ];

  if (error) {
    return (
      <div className="applications-list">
        <Alert
          message="Ошибка загрузки"
          description={error}
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="applications-list">
      <div className="page-header">
        <Title level={2}>Список заявок</Title>
      </div>

      <ApplicationsFilter
        onFilter={handleFilter}
        onReset={handleResetFilter}
      />

      <div className="table-container">
        <Table
          columns={columns}
          dataSource={filteredApplications}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Всего: ${total} заявок`,
          }}
          scroll={{ x: 1000 }}
        />
      </div>
    </div>
  );
};

export default ApplicationsList;
