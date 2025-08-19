import React, { useEffect, useState } from 'react';
import { Contract, ContractStatus } from '../interfaces/contract';
import { getAllContracts, createContract } from '../services/contractService';
import { Location } from '../interfaces/location';
import { getAllLocations } from '../services/locationService';
import { Pagination } from '../interfaces/pagination';
import { Table } from 'antd';

const ContractsPage: React.FC = () => {
  const [contracts, setContracts] = useState<Pagination<Contract>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });
  const [newContract, setNewContract] = useState({ 
    tenant: '', 
    tenantDNI: '', 
    startDate: new Date(), 
    endDate: new Date(), 
    sheduleAmount: [], 
    status: 'ACTIVO' as ContractStatus, 
    locationId: 0 }
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const fetchContracts = async () => {
      const data = await getAllContracts(currentPage, pageSize);
      setContracts(data);
    };
    fetchContracts();
  }, [currentPage, pageSize]);

  const handleCreateContract = async () => {
    await createContract(newContract);
    //setContracts([...contracts, createdContract]);
    setCurrentPage(1);
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Tenant',
      dataIndex: 'tenant',
      key: 'tenant',
    },
    {
      title: 'DNI',
      dataIndex: 'tenantDNI',
      key: 'tenantDNI',
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      key: 'startDate',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'End Date',
      dataIndex: 'endDate',
      key: 'endDate',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Location',
      dataIndex: ['location', 'name'],
      key: 'location',
    },
    
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Contracts</h1>
      {/* Add form for creating a new contract here */}
      <Table 
        dataSource={contracts.items} 
        columns={columns} 
        rowKey="id" 
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: contracts.total,
        }}
        onChange={handleTableChange}
      />
    </div>
  );
};

export default ContractsPage;