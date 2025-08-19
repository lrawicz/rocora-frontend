import React, { useEffect, useState } from 'react';
import { Payment, PaymentType } from '../interfaces/payment';
import { getAllPayments, createPayment } from '../services/paymentService';
import { Contract } from '../interfaces/contract';
import { getAllContracts } from '../services/contractService';
import { Pagination } from '../interfaces/pagination';
import { Table } from 'antd';

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<Pagination<Payment>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });

  const [newPayment, setNewPayment] = useState({ 
    date: new Date(), 
    amount: 0, 
    type: 'efectivo' as PaymentType, 
    contractId: 0 
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const fetchPayments = async () => {
      const data = await getAllPayments(currentPage, pageSize);
      setPayments(data);
    };
    fetchPayments();
  }, [currentPage, pageSize]);

  const handleCreatePayment = async () => {
    await createPayment(newPayment);
    // setPayments([...payments, createdPayment]);
    setCurrentPage(1);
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
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Payments</h1>
      {/* Add form for creating a new payment here */}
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
  );
};

export default PaymentsPage;