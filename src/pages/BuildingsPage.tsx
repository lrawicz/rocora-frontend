import React, { useEffect, useState } from 'react';
import { Building } from '../interfaces/building';
import { getAllBuildings, createBuilding } from '../services/buildingService';
import { Pagination } from '../interfaces/pagination';
import { Table } from 'antd';
import { render } from '@testing-library/react';

const BuildingsPage: React.FC = () => {
  const [buildings, setBuildings] = useState<Pagination<Building>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });
  const [newBuilding, setNewBuilding] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const fetchBuildings = async () => {
      const data = await getAllBuildings(currentPage, pageSize);
      setBuildings(data);
    };
    fetchBuildings();
  }, [currentPage, pageSize]);

  const handleCreateBuilding = async () => {
    await createBuilding(newBuilding);
    setNewBuilding('');
    // After creating a building, re-fetch the first page of data
    setCurrentPage(1);
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Direction',
      dataIndex: 'direction',
      key: 'direction',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text:string, record:any) => (
        <div>
          <button onClick={() => {console.log(record.id)}}>Delete</button>
          <button onClick={() => {console.log(record.id)}}>Update</button>

        </div>
      )
    }
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Buildings</h1>
      <Table 
        dataSource={buildings.items} 
        columns={columns} 
        rowKey="id" 
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: buildings.total,
        }}
        onChange={handleTableChange}
      />
    </div>
  );
};

export default BuildingsPage;