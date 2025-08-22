
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, DatePicker, Select, Tabs, Table, Button, InputNumber } from 'antd';
import { CONTRACT_STATUSES, TaskAmount } from '../../interfaces/contract';
import { Location } from '../../interfaces/location';
import moment from 'moment';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { locationService } from '../../services/locationService';
import { REAPAIR_TYPE, Repair } from '../../interfaces/repair';

const { Option } = Select;
const { TabPane } = Tabs;

interface RepairFormProps {
  open: boolean;
  repair: Repair | null;
  onSave: (contract: Repair) => void;
  onCancel: () => void;
}

const RepairForm: React.FC<RepairFormProps> = ({ open, repair, onSave, onCancel }) => {
  const [form] = Form.useForm();
  const [locations, setLocations] = useState<Location[]>([]);
  const [scheduleAmount, setScheduleAmount] = useState<TaskAmount[]>([]);
  const [editingKey, setEditingKey] = useState<string>('');

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await locationService.getAll(1, 100);
      setLocations(data.items);
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    if (repair) {
      form.setFieldsValue({
        ...repair,
        locationId: repair.location.id,
      });
    } else {
      form.resetFields();
      setScheduleAmount([]);
    }
  }, [repair, form]);

  const isEditing = (record: TaskAmount) => record.key === editingKey;

  const edit = (record: Partial<TaskAmount> & { key: React.Key }) => {
    form.setFieldsValue({ ...record, startDate: moment(record.startDate) });
    setEditingKey(record.key as string);
  };

  const cancel = () => {
    setEditingKey('');
  };

  const handleOk = () => {
    form.validateFields().then(async (values) => {
      try {
        const row = (await form.validateFields()) as TaskAmount;
        const newData = [...scheduleAmount];
        const index = newData.findIndex((item) => editingKey === item.key);
        if (index > -1) {
          const item = newData[index];
          newData.splice(index, 1, { ...item, ...row });
          setScheduleAmount(newData);
          setEditingKey('');
        } else {
          newData.push(row);
          setScheduleAmount(newData);
          setEditingKey('');
        }
        onSave({ ...repair, ...values, sheduleAmount: scheduleAmount });
      } catch (errInfo) {
        console.log('Validate Failed:', errInfo);
      }
    });
  };

  const handleAdd = () => {
    const key = (scheduleAmount.length + 1).toString();
    const newData: TaskAmount = {
      key,
      amount: 0,
      startDate: new Date(),
      months: 1,
    };
    setScheduleAmount([...scheduleAmount, newData]);
    edit(newData);
  };

  const handleDelete = (key: string) => {
    setScheduleAmount(scheduleAmount.filter(item => item.key !== key));
  };

  const save = async (key: React.Key) => {
    try {
      const row = (await form.validateFields()) as TaskAmount;
      const newData = [...scheduleAmount];
      const index = newData.findIndex((item) => key === item.key);
      if (index > -1) {
        const item = newData[index];
        newData.splice(index, 1, { ...item, ...row });
        setScheduleAmount(newData);
        setEditingKey('');
      } else {
        newData.push(row);
        setScheduleAmount(newData);
        setEditingKey('');
      }
    } catch (errInfo) {
      console.log('Validate Failed:', errInfo);
    }
  };

  const columns = [
    { title: 'Amount', dataIndex: 'amount', editable: true, inputType: 'number' },
    { title: 'Start Date', dataIndex: 'startDate', editable: true, inputType: 'date', render: (date: any) => moment(date).format('YYYY-MM-DD') },
    { title: 'Months', dataIndex: 'months', editable: true, inputType: 'number' },
    {
      title: 'Action',
      dataIndex: 'action',
      render: (_: any, record: TaskAmount) => {
        const editable = isEditing(record);
        return editable ? (
          <span>
            <Button onClick={() => save(record.key)} style={{ marginRight: 8 }}>Save</Button>
            <Button onClick={cancel}>Cancel</Button>
          </span>
        ) : (
          <span>
            <Button disabled={editingKey !== ''} onClick={() => edit(record)} style={{ marginRight: 8 }}><EditOutlined /></Button>
            <Button onClick={() => handleDelete(record.key)}><DeleteOutlined /></Button>
          </span>
        );
      },
    },
  ];

  const mergedColumns = columns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: TaskAmount) => ({
        record,
        inputType: col.inputType,
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  return (
    <Modal title={repair ? 'Edit Contract' : 'Create Contract'} open={open} onOk={handleOk} onCancel={onCancel} width={800}>
      <Form form={form} component={false}>
        <Form.Item name="type" label="Type" rules={[{ required: true }]}>
          <Select>
            {REAPAIR_TYPE.map(type => <Option key={type} value={type}>{type}</Option>)}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RepairForm;
