import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { locationService } from '../../services/locationService';
import LocationForm from '../../components/forms/LocationForm';
import NumberFilter from '../../components/filters/NumberFilter';
import StringFilter from '../../components/filters/StringFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import { Location, LOCATION_STATUSES } from '../../interfaces/location';

const LocationsPage: React.FC = () => {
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
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'name', title: 'Name' }} callback={handleFilter} />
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
          options={LOCATION_STATUSES}
          element={{ dataIndex: 'status', title: 'Status' }}
          callback={handleFilter}
        />
      ),
    },
    {
      title: 'Building',
      dataIndex: ['building', 'direction'],
      key: 'building',
    },
  ];

  const prepareDataForSave = (location: Location) => {
    const data: any = { ...location };
    delete data.building;
    return data;
  };

  return (
    <TablePage<Location>
      service={locationService}
      columns={columns}
      formComponent={LocationForm}
      pageTitle="Locations"
      entityName="Location"
      prepareDataForSave={prepareDataForSave}
    />
  );
};

export default LocationsPage;
