import React from 'react';
import { Form, Select, DatePicker, Button, Space } from 'antd';
import { applicationTypes, applicationStatuses } from '../api/mockData';
import { ApplicationFilters } from '../types';
import '../styles/ApplicationsFilter.scss';

const { RangePicker } = DatePicker;

interface ApplicationsFilterProps {
  onFilter: (filters: ApplicationFilters) => void;
  onReset: () => void;
}

const ApplicationsFilter: React.FC<ApplicationsFilterProps> = ({ onFilter, onReset }) => {
  const [form] = Form.useForm();

  const handleValuesChange = (changedValues: any, allValues: any) => {
    const filters: ApplicationFilters = {
      type: allValues.type,
      status: allValues.status,
      dateRange: allValues.dateRange ? {
        start: allValues.dateRange[0]?.format('YYYY-MM-DD'),
        end: allValues.dateRange[1]?.format('YYYY-MM-DD')
      } : null
    };
    onFilter(filters);
  };

  const handleReset = () => {
    form.resetFields();
    onReset();
  };

  return (
    <div className="applications-filter">
      <Form
        form={form}
        layout="inline"
        onValuesChange={handleValuesChange}
        className="filter-form"
      >
        <Form.Item name="type" label="Тип заявки">
          <Select
            placeholder="Все типы"
            allowClear
            style={{ width: 200 }}
          >
            {Object.entries(applicationTypes).map(([key, value]) => (
              <Select.Option key={key} value={key}>
                {value}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="status" label="Статус">
          <Select
            placeholder="Все статусы"
            allowClear
            style={{ width: 200 }}
          >
            {Object.entries(applicationStatuses).map(([key, value]) => (
              <Select.Option key={key} value={key}>
                {value}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="dateRange" label="Дата создания">
          <RangePicker format="DD.MM.YYYY" />
        </Form.Item>

        <Form.Item>
          <Button onClick={handleReset}>
            Сбросить фильтры
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ApplicationsFilter;
