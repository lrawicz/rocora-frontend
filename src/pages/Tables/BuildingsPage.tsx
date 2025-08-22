import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { buildingService } from '../../services/buildingService';
import BuildingForm from '../../components/forms/BuildingForm';
import NumberFilter from '../../components/filters/NumberFilter';
import StringFilter from '../../components/filters/StringFilter';
import { Building } from '../../interfaces/building';


const BuildingsPage: React.FC = () => {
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
      title: 'Direction',
      dataIndex: 'direction',
      key: 'direction',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'direction', title: 'Direction' }} callback={handleFilter} />
      ),
    },
  ];

  const prepareDataForSave = (building: Building) => {
    return { direction: building.direction };
  };


  return (
    <TablePage<Building>
      service={buildingService}
      columns={columns}
      formComponent={BuildingForm}
      pageTitle="Buildings"
      entityName="Building"
      prepareDataForSave={prepareDataForSave}
    />
  );
};

export default BuildingsPage;
