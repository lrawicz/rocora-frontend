
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, Select } from 'antd';
import { Location, LOCATION_STATUSES, LocationStatus } from '../../interfaces/location';
import { Building } from '../../interfaces/building';
import { getAllBuildings } from '../../services/buildingService';

const { Option } = Select;

interface LocationFormProps {
  visible: boolean;
  location: Location | null;
  onSave: (location: Location) => void;
  onCancel: () => void;
}

const LocationForm: React.FC<LocationFormProps> = ({ visible, location, onSave, onCancel }) => {
  const [form] = Form.useForm();
  const [buildings, setBuildings] = useState<Building[]>([]);

  useEffect(() => {
    const fetchBuildings = async () => {
      const data = await getAllBuildings(1, 100); // Fetch all buildings
      setBuildings(data.items);
    };
    fetchBuildings();
  }, []);

  useEffect(() => {
    if (location) {
      form.setFieldsValue(location);
    } else {
      form.resetFields();
    }
  }, [location, form]);

  const handleOk = () => {
    form.validateFields().then(values => {
      onSave({ ...location, ...values });
    });
  };

  return (
    <Modal
      title={location ? 'Edit Location' : 'Create Location'}
      visible={visible}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select>
            {
              LOCATION_STATUSES.map(status => (
                <Option key={status} value={status}>{status}</Option>
              ))
            }
          </Select>
        </Form.Item>
        <Form.Item name="additionalInfo" label="Additional Info">
          <Input.TextArea />
        </Form.Item>
        <Form.Item name="buildingId" label="Building" rules={[{ required: true }]}>
          <Select>
            {buildings.map(building => (
              <Option key={building.id} value={building.id}>{building.direction}</Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LocationForm;
