
import React, { useEffect } from 'react';
import { Form, Input, Modal } from 'antd';
import { Building } from '../../interfaces/building';

interface BuildingFormProps {
  visible: boolean;
  building: Building | null;
  onSave: (building: Building) => void;
  onCancel: () => void;
}

const BuildingForm: React.FC<BuildingFormProps> = ({ visible, building, onSave, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (building) {
      form.setFieldsValue(building);
    } else {
      form.resetFields();
    }
  }, [building, form]);

  const handleOk = () => {
    form.validateFields().then(values => {
      onSave({ ...building, ...values });
    });
  };

  return (
    <Modal
      title={building ? 'Edit Building' : 'Create Building'}
      visible={visible}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="direction"
          label="Direction"
          rules={[{ required: true, message: 'Please input the direction!' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default BuildingForm;
