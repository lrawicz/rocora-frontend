
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, DatePicker, Select, InputNumber } from 'antd';
import { Contract, CONTRACT_STATUSES, ContractStatus } from '../../interfaces/contract';
import { Location } from '../../interfaces/location';
import { getAllLocations } from '../../services/locationService';
import moment from 'moment';

const { Option } = Select;

interface ContractFormProps {
  visible: boolean;
  contract: Contract | null;
  onSave: (contract: Contract) => void;
  onCancel: () => void;
}

const ContractForm: React.FC<ContractFormProps> = ({ visible, contract, onSave, onCancel }) => {
  const [form] = Form.useForm();
  const [locations, setLocations] = useState<Location[]>([]);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await getAllLocations(1, 100); // Fetch all locations
      setLocations(data.items);
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    if (contract) {
      form.setFieldsValue({
        ...contract,
        startDate: moment(contract.startDate),
        endDate: moment(contract.endDate),
      });
    } else {
      form.resetFields();
    }
  }, [contract, form]);

  const handleOk = () => {
    form.validateFields().then(values => {
      onSave({ ...contract, ...values });
    });
  };

  return (
    <Modal
      title={contract ? 'Edit Contract' : 'Create Contract'}
      visible={visible}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="tenant" label="Tenant" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="tenantDNI" label="Tenant DNI" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="startDate" label="Start Date" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>
        <Form.Item name="endDate" label="End Date" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select>
            {
            CONTRACT_STATUSES.map(status => (
              <Option key={status} value={status}>{status}</Option>
            ))
            }
          </Select>
        </Form.Item>
        <Form.Item name="locationId" label="Location" rules={[{ required: true }]}>
          <Select>
            {locations.map(location => (
              <Option key={location.id} value={location.id}>{location.name}</Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ContractForm;
