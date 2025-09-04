import React from 'react';
import { SearchOutlined } from '@ant-design/icons';
import TablePage from '../../components/TablePage';
import { locationService } from '../../services/locationService';
import LocationForm from '../../components/forms/LocationForm';
import StringFilter from '../../components/filters/StringFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import { Location, LOCATION_STATUSES } from '../../interfaces/location';
import EntityFilter from '../../components/filters/EntityFilter';
import { buildingService } from '../../services/buildingService';

const LocationsPage: React.FC = () => {
  const columns = (handleFilter: (dataIndex: string, value: any) => void) => [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <StringFilter {...props} element={{ dataIndex: 'id', title: 'ID' }} callback={handleFilter} />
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
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => (
        <EntityFilter
          {...props}
          element= {{ title: "building", dataIndex: "buildingId" }}
          entityService={buildingService}
          valueKey= "id"
          displayKey= "direction"
          callback={handleFilter}
        />
      ),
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
