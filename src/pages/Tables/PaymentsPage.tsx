import React, { useEffect, useState } from 'react';
import { Payment, PAYMENT_TYPE } from '../../interfaces/payment';
import { getAllPayments, createPayment, updatePayment, removePayment } from '../../services/paymentService';

import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import PaymentForm from '../../components/forms/PaymentForm';
import { Table, Button, message, Input } from 'antd';
import { Pagination } from '../../interfaces/pagination';
import NumberFilter from '../../components/filters/NumberFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import DateFilter from '../../components/filters/DateFilter';

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<Pagination<Payment>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchPayments = async () => {
    const data = await getAllPayments(currentPage, pageSize, filters);
    setPayments(data);
  };

  useEffect(() => {
    fetchPayments();
  }, [currentPage, pageSize, filters]);

  const handleCreate = () => {
    setEditingPayment(null);
    setIsModalVisible(true);
  };

  const handleEdit = (payment: Payment) => {
    setEditingPayment(payment);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await removePayment(id);
      message.success('Payment deleted successfully');
      fetchPayments();
    } catch (error) {
      message.error('Failed to delete payment');
    }
  };

  const handleSave = async (payment: Payment) => {
    try {
      const data = {...payment, contractId:payment.contract.id}
      if (editingPayment) {
        await updatePayment(editingPayment.id, data);
        message.success('Payment updated successfully');
      } else {
        await createPayment(data);
        message.success('Payment created successfully');
      }
      setIsModalVisible(false);
      fetchPayments();
    } catch (error) {
      message.error('Failed to save payment');
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleFilter = (dataIndex: string, value: any) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [dataIndex]: value,
    }));
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <NumberFilter
                                        {...props} 
                                        element= {{dataIndex:'id', title:'id'}} 
                                        handleFilter={handleFilter}
                                      />
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <DateFilter
                                        {...props} 
                                        element= {{dataIndex:'date', title:'date'}} 
                                        handleFilter={handleFilter}
                                      />
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <NumberFilter
                                        {...props} 
                                        element= {{dataIndex:'amount', title:'amount'}} 
                                        handleFilter={handleFilter}
                                      />
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <EnumFilter
                                        options={PAYMENT_TYPE} 
                                        {...props} 
                                        element= {{dataIndex:'amount', title:'amount'}} 
                                        handleFilter={handleFilter}
                                      />
    },
    {
      title: 'Location',
      dataIndex: ['contract','location', 'name'],
      key: 'direction',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: any) => (
        <div style={{ padding: 8 }}>
          <Input
            placeholder={`Search location`}
            value={selectedKeys[0]}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => handleFilter('location', selectedKeys[0])}
            style={{ marginBottom: 8, display: 'block' }}
          />
          <Button
            type="primary"
            onClick={() => handleFilter('location', selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('location', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text: string, record: Payment) => (
        <div>
          <EditOutlined style={{ fontSize: '20px', cursor: 'pointer' }} onClick={() => handleEdit(record)} />
          <DeleteOutlined style={{ fontSize: '20px', marginLeft: '10px', cursor: 'pointer' }} onClick={() => handleDelete(record.id)} />
        </div>
      ),
    },
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Payments</h1>
      <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginBottom: '20px' }}>
        Create Payment
      </Button>
      <div className="table-container">
        <Table 
          dataSource={payments.items} 
          columns={columns} 
          rowKey="id" 
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: payments.total,
          }}
          onChange={handleTableChange}
        />
      </div>
      <PaymentForm
        open={isModalVisible}
        payment={editingPayment}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default PaymentsPage;