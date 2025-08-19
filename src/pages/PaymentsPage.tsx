import React, { useEffect, useState } from 'react';
import { Payment, PaymentType } from '../interfaces/payment';
import { getAllPayments, createPayment, updatePayment, removePayment } from '../services/paymentService';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import PaymentForm from '../components/forms/PaymentForm';
import { Table, Button, Modal, message } from 'antd';
import { Pagination } from '../interfaces/pagination';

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

  const fetchPayments = async () => {
    const data = await getAllPayments(currentPage, pageSize);
    setPayments(data);
  };

  useEffect(() => {
    fetchPayments();
  }, [currentPage, pageSize]);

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

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Location',
      dataIndex: ['contract','location', 'name'],
      key: 'direction',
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
      <PaymentForm
        visible={isModalVisible}
        payment={editingPayment}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default PaymentsPage;