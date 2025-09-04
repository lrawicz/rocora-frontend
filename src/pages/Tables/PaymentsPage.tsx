import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { paymentService } from '../../services/paymentService';
import PaymentForm from '../../components/forms/PaymentForm';
import NumberFilter from '../../components/filters/NumberFilter';
import DateFilter from '../../components/filters/DateFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import { Payment, PAYMENT_TYPE } from '../../interfaces/payment';
import EntityFilter from '../../components/filters/EntityFilter';
import { constractService } from '../../services/contractService';

const PaymentsPage: React.FC = () => {
  const columns = (handleFilter: (dataIndex: string, value: any) => void) => [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <NumberFilter {...props} element={{ dataIndex: 'id', title: 'ID' }} callback={handleFilter} />
      ),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <DateFilter {...props} element={{ dataIndex: 'date', title: 'Date' }} callback={handleFilter} />
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <NumberFilter {...props} element={{ dataIndex: 'amount', title: 'Amount' }} callback={handleFilter} />
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <EnumFilter
          {...props}
          options={PAYMENT_TYPE}
          element={{ dataIndex: 'type', title: 'Type' }}
          callback={handleFilter}
        />
      ),
    },
    {
      title: 'Contract',
      dataIndex: 'contractDisplayName',
      key: 'building',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <EntityFilter
          {...props}
          element= {{ title: "contract", dataIndex: "contractId" }}
          entityService={constractService}
          valueKey= "id"
          displayKey= "displayName"
          callback={handleFilter}
        />
      ),
    },
  ];

  const prepareDataForSave = (payment: Payment) => {
    return { ...payment, contractId: payment.contract.id };
  };

  return (
    <TablePage<Payment>
      service={paymentService}
      columns={columns}
      formComponent={PaymentForm}
      pageTitle="Payments"
      entityName="Payment"
      prepareDataForSave={prepareDataForSave}
    />
  );
};

export default PaymentsPage;
