import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { repairService } from '../../services/repairService';
import RepairForm from '../../components/forms/RepairForm';
import NumberFilter from '../../components/filters/NumberFilter';
import StringFilter from '../../components/filters/StringFilter';
import DateFilter from '../../components/filters/DateFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import { Repair, REAPAIR_STATUS } from '../../interfaces/repair';

const RepairsPage: React.FC = () => {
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
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'description', title: 'Description' }} callback={handleFilter} />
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
          options={REAPAIR_STATUS}
          element={{ dataIndex: 'status', title: 'Status' }}
          callback={handleFilter}
        />
      ),
    },
    {
      title: 'Location',
      dataIndex: ['location', 'name'],
      key: 'location',
    },
  ];

  const prepareDataForSave = (repair: Repair) => {
    return { ...repair, locationId: repair.location.id };
  };

  return (
    <TablePage<Repair>
      service={repairService}
      columns={columns}
      formComponent={RepairForm}
      pageTitle="Repairs"
      entityName="Repair"
      prepareDataForSave={prepareDataForSave}
    />
  );
};

export default RepairsPage;
