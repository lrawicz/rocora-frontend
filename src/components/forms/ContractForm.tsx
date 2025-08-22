
import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, DatePicker, Select, Tabs, Table, Button, InputNumber } from 'antd';
import { Contract, CONTRACT_STATUSES, TaskAmount } from '../../interfaces/contract';
import { Location } from '../../interfaces/location';
import moment from 'moment';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { locationService } from '../../services/locationService';

const { Option } = Select;
const { TabPane } = Tabs;

interface ContractFormProps {
  open: boolean;
  contract: Contract | null;
  onSave: (contract: Contract) => void;
  onCancel: () => void;
}

const EditableCell = ({ editing, dataIndex, title, inputType, record, index, children, ...restProps }: any) => {
  const inputNode = inputType === 'number' ? <InputNumber /> : <DatePicker />;
  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[
            {
              required: true,
              message: `Please Input ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};

const ContractForm: React.FC<ContractFormProps> = ({ open: visible, contract, onSave, onCancel }) => {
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
    if (contract) {
      form.setFieldsValue({
        ...contract,
        startDate: moment(contract.startDate),
        endDate: moment(contract.endDate),
        locationId: contract.location.id,
      });
      setScheduleAmount(contract.sheduleAmount?.map((sa, i) => ({...sa, key: i.toString()})) || []);
    } else {
      form.resetFields();
      setScheduleAmount([]);
    }
  }, [contract, form]);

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
        onSave({ ...contract, ...values, sheduleAmount: scheduleAmount });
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
    <Modal title={contract ? 'Edit Contract' : 'Create Contract'} open={visible} onOk={handleOk} onCancel={onCancel} width={800}>
      <Form form={form} component={false}>
        <Tabs defaultActiveKey="1">
          <TabPane tab="General" key="1">
            <Form.Item name="tenant" label="Tenant" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="tenantDNI" label="Tenant DNI" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="startDate" label="Start Date" rules={[{ required: true }]}><DatePicker /></Form.Item>
            <Form.Item name="endDate" label="End Date" rules={[{ required: true }]}><DatePicker /></Form.Item>
            <Form.Item name="status" label="Status" rules={[{ required: true }]}>
              <Select>
                {CONTRACT_STATUSES.map(status => <Option key={status} value={status}>{status}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="locationId" label="Location" rules={[{ required: true }]}>
              <Select>
                {locations.map(location => <Option key={location.id} value={location.id}>{location.name}</Option>)}
              </Select>
            </Form.Item>
          </TabPane>
          <TabPane tab="Agenda" key="2">
            <Button onClick={handleAdd} type="primary" style={{ marginBottom: 16 }}><PlusOutlined /> Add Task</Button>
            <Table
              components={{ body: { cell: EditableCell } }}
              bordered
              dataSource={scheduleAmount}
              columns={mergedColumns}
              rowClassName="editable-row"
              rowKey="key"
            />
          </TabPane>
        </Tabs>
      </Form>
    </Modal>
  );
};

export default ContractForm;
