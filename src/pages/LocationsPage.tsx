import React, { useEffect, useState } from 'react';
import { Location, LocationStatus } from '../interfaces/location';
import { getAllLocations, createLocation } from '../services/locationService';
import { Building } from '../interfaces/building';
import { getAllBuildings } from '../services/buildingService';
import { Pagination } from '../interfaces/pagination';
import { Table } from 'antd';

const LocationsPage: React.FC = () => {
  const [locations, setLocations] = useState<Pagination<Location>>({
      items: [],
      total: 0,
      page: 0,
      limit: 0
    });
  const [newLocation, setNewLocation] = useState(
    { 
      name: '', 
      status: 'DISPONIBLE_PARA_ALQUILAR' as LocationStatus,
      additionalInfo: '', 
      buildingId: 0 
    });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await getAllLocations(currentPage, pageSize);
      setLocations(data);
    };
    // const fetchBuildings = async () => {
    //   const data = await getAllBuildings();
    //   setBuildings(data);
    // };
    fetchLocations();
    // fetchBuildings();
  }, [currentPage, pageSize]);

  const handleCreateLocation = async () => {
    await createLocation(newLocation);
    // setLocations([...locations, createdLocation]);
    setCurrentPage(1);
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Building',
      dataIndex: ['building', 'direction'],
      key: 'building',
    },
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Locations</h1>
      <Table 
        dataSource={locations.items} 
        columns={columns} 
        rowKey="id" 
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: locations.total,
        }}
        onChange={handleTableChange}
      />
    </div>
  );
};

export default LocationsPage;