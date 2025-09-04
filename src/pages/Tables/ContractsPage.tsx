import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { constractService } from '../../services/contractService';
import ContractForm from '../../components/forms/ContractForm';
import NumberFilter from '../../components/filters/NumberFilter';
import StringFilter from '../../components/filters/StringFilter';
import DateFilter from '../../components/filters/DateFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import { Contract, CONTRACT_STATUSES } from '../../interfaces/contract';
import { locationService } from '../../services/locationService';
import EntityFilter from '../../components/filters/EntityFilter';

const ContractsPage: React.FC = () => {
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
      title: 'Tenant',
      dataIndex: 'tenant',
      key: 'tenant',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'tenant', title: 'Tenant' }} callback={handleFilter} />
      ),
    },
    {
      title: 'DNI',
      dataIndex: 'tenantDNI',
      key: 'tenantDNI',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'tenantDNI', title: 'DNI' }} callback={handleFilter} />
      ),
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      key: 'startDate',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <DateFilter {...props} element={{ dataIndex: 'startDate', title: 'Start Date' }} callback={handleFilter} />
      ),
    },
    {
      title: 'End Date',
      dataIndex: 'endDate',
      key: 'endDate',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <DateFilter {...props} element={{ dataIndex: 'endDate', title: 'End Date' }} callback={handleFilter} />
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <EnumFilter
          {...props}
          options={CONTRACT_STATUSES}
          element={{ dataIndex: 'status', title: 'Status' }}
          callback={handleFilter}
        />
      ),
    },
    {
      title: 'Location',
      dataIndex: ['location', 'name'],
      key: 'location',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <EntityFilter
          {...props}
          element= {{ title: "location", dataIndex: "locationId" }}
          entityService={locationService}
          valueKey= "id"
          displayKey= "name"
          callback={handleFilter}
        />
      ),
    }
  ];

  const prepareDataForSave = (contract: Contract) => {
    return { ...contract, locationId: contract.location.id };
  };

  return (
    <TablePage<Contract>
      service={constractService}
      columns={columns}
      formComponent={ContractForm}
      pageTitle="Contracts"
      entityName="Contract"
      prepareDataForSave={prepareDataForSave}
    />
  );
};

export default ContractsPage;
