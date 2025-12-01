import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  Typography,
  Descriptions,
  Tag,
  Spin,
  Alert,
  message,
  Divider
} from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useApplication } from '../hooks/useApplication';
import { applicationTypes, applicationStatuses } from '../api/mockData';
import { ApplicationStatus } from '../types';
import '../styles/ApplicationDetail.scss';

const { Title } = Typography;
const { TextArea } = Input;

interface FormValues {
  name: string;
  description: string;
}

const ApplicationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { application, loading, error, updating, updateApp, changeStatus } = useApplication(id);
  const [form] = Form.useForm<FormValues>();

  const handleSave = async (values: FormValues) => {
    try {
      await updateApp(values);
      message.success('Заявка успешно обновлена');
    } catch (err) {
      message.error('Ошибка при сохранении: ' + (err instanceof Error ? err.message : 'Неизвестная ошибка'));
    }
  };

  const handleStatusChange = async (newStatus: ApplicationStatus) => {
    try {
      await changeStatus(newStatus);
      message.success('Статус успешно изменен');
    } catch (err) {
      message.error('Ошибка при изменении статуса: ' + (err instanceof Error ? err.message : 'Неизвестная ошибка'));
    }
  };

  const getStatusColor = (status: ApplicationStatus): string => {
    const colors: Record<ApplicationStatus, string> = {
      pending: 'blue',
      approved: 'green',
      rejected: 'red'
    };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <div className="application-detail loading-container">
        <Spin size="large" tip="Загрузка данных..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="application-detail">
        <Alert
          message="Ошибка загрузки"
          description={error}
          type="error"
          showIcon
          action={
            <Button onClick={() => navigate('/')}>
              Вернуться к списку
            </Button>
          }
        />
      </div>
    );
  }

  if (!application) {
    return null;
  }

  return (
    <div className="application-detail">
      <div className="page-header">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/')}
          className="back-button"
        >
          Назад к списку
        </Button>
        <Title level={2}>Заявка #{application.id}</Title>
      </div>

      {/* Основная информация */}
      <Card title="Основная информация" className="info-card">
        <Descriptions column={{ xs: 1, sm: 2, md: 2 }} bordered>
          <Descriptions.Item label="Номер заявки">
            <strong>#{application.id}</strong>
          </Descriptions.Item>
          <Descriptions.Item label="Дата создания">
            {dayjs(application.createdAt).format('DD.MM.YYYY HH:mm')}
          </Descriptions.Item>
          <Descriptions.Item label="Тип заявки">
            {applicationTypes[application.type] || application.type}
          </Descriptions.Item>
          <Descriptions.Item label="Текущий статус">
            <Tag color={getStatusColor(application.status)}>
              {applicationStatuses[application.status] || application.status}
            </Tag>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* Форма редактирования */}
      <Card
        title="Редактирование заявки"
        className="edit-card"
        extra={
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => form.submit()}
            loading={updating}
          >
            Сохранить изменения
          </Button>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{
            name: application.name,
            description: application.description
          }}
        >
          <Form.Item
            label="Наименование изделия"
            name="name"
            rules={[
              { required: true, message: 'Пожалуйста, введите наименование' },
              { min: 3, message: 'Минимум 3 символа' }
            ]}
          >
            <Input placeholder="Введите наименование изделия" size="large" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[
              { required: true, message: 'Пожалуйста, введите описание' },
              { min: 10, message: 'Минимум 10 символов' }
            ]}
          >
            <TextArea
              placeholder="Введите подробное описание заявки"
              rows={6}
              showCount
              maxLength={500}
            />
          </Form.Item>
        </Form>
      </Card>

      {/* Управление статусом */}
      <Card title="Управление статусом" className="status-card">
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div className="status-info">
            <span className="label">Текущий статус:</span>
            <Tag color={getStatusColor(application.status)} className="current-status">
              {applicationStatuses[application.status] || application.status}
            </Tag>
          </div>

          <Divider>Изменить статус на:</Divider>

          <Space wrap size="middle">
            <Button
              type={application.status === 'pending' ? 'primary' : 'default'}
              onClick={() => handleStatusChange('pending')}
              loading={updating}
              disabled={application.status === 'pending'}
              size="large"
            >
              На рассмотрении
            </Button>
            <Button
              type={application.status === 'approved' ? 'primary' : 'default'}
              onClick={() => handleStatusChange('approved')}
              loading={updating}
              disabled={application.status === 'approved'}
              size="large"
              style={{
                backgroundColor: application.status === 'approved' ? '#52c41a' : undefined,
                borderColor: application.status === 'approved' ? '#52c41a' : undefined
              }}
            >
              Одобрено
            </Button>
            <Button
              type={application.status === 'rejected' ? 'primary' : 'default'}
              danger={application.status === 'rejected'}
              onClick={() => handleStatusChange('rejected')}
              loading={updating}
              disabled={application.status === 'rejected'}
              size="large"
            >
              Отклонено
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  );
};

export default ApplicationDetail;
