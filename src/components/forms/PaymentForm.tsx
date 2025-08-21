
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, DatePicker, Select, InputNumber } from 'antd';
import { Payment, PAYMENT_TYPE, PaymentType } from '../../interfaces/payment';
import { Contract } from '../../interfaces/contract';
import { getAllContracts } from '../../services/contractService';
import moment from 'moment';

const { Option } = Select;

interface PaymentFormProps {
  open: boolean;
  payment: Payment | null;
  onSave: (payment: Payment) => void;
  onCancel: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ open: visible, payment, onSave, onCancel }) => {
  const [form] = Form.useForm();
  const [contracts, setContracts] = useState<Contract[]>([]);

  useEffect(() => {
    const fetchContracts = async () => {
      const data = await getAllContracts(1, 100); // Fetch all contracts
      setContracts(data.items);
    };
    fetchContracts();
  }, []);

  useEffect(() => {
    if (payment) {
      form.setFieldsValue({
        ...payment,
        date: moment(payment.date),
        contractId: payment.contract.id
      });
    } else {
      form.resetFields();
    }
  }, [payment, form]);

  const handleOk = () => {
    form.validateFields().then(values => {
      onSave({ ...payment, ...values });
    });
  };

  return (
    <Modal
      title={payment ? 'Edit Payment' : 'Create Payment'}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="date" label="Date" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>
        <Form.Item name="amount" label="Amount" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="type" label="Type" rules={[{ required: true }]}>
          <Select>
            {
                PAYMENT_TYPE.map(status => (
                  <Option key={status} value={status}>{status}</Option>
                ))
            }
          </Select>
        </Form.Item>
        <Form.Item name="contractId" label="Contract" rules={[{ required: true }]}>
          <Select>
            {contracts.map(contract => (
              <Option key={contract.id} value={contract.id}>{contract.tenant} - {contract.location.name}</Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PaymentForm;
