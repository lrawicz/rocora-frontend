import React, { useEffect, useState } from 'react';
import { Contract, ContractStatus } from '../interfaces/contract';
import { getAllContracts, createContract, updateContract, removeContract } from '../services/contractService';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import ContractForm from '../components/forms/ContractForm';
import { Table, Button, Modal, message } from 'antd';
import { Pagination } from '../interfaces/pagination';

const ContractsPage: React.FC = () => {
  const [contracts, setContracts] = useState<Pagination<Contract>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);

  const fetchContracts = async () => {
    const data = await getAllContracts(currentPage, pageSize);
    setContracts(data);
  };

  useEffect(() => {
    fetchContracts();
  }, [currentPage, pageSize]);

  const handleCreate = () => {
    setEditingContract(null);
    setIsModalVisible(true);
  };

  const handleEdit = (contract: Contract) => {
    setEditingContract(contract);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await removeContract(id);
      message.success('Contract deleted successfully');
      fetchContracts();
    } catch (error) {
      message.error('Failed to delete contract');
    }
  };

  const handleSave = async (contract: Contract) => {
    try {
      let data:any = {...contract, locationId:contract.location.id}
      
      if (editingContract) {
        await updateContract(editingContract.id, data);
        message.success('Contract updated successfully');
      } else {
        await createContract(data);
        message.success('Contract created successfully');
      }
      setIsModalVisible(false);
      fetchContracts();
    } catch (error) {
      message.error('Failed to save contract');
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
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
    {
      title: 'Actions',
      key: 'actions',
      render: (text: string, record: Contract) => (
        <div>
          <EditOutlined style={{ fontSize: '20px', cursor: 'pointer' }} onClick={() => handleEdit(record)} />
          <DeleteOutlined style={{ fontSize: '20px', marginLeft: '10px', cursor: 'pointer' }} onClick={() => handleDelete(record.id)} />
        </div>
      ),
    },
    
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Contracts</h1>
      <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginBottom: '20px' }}>
        Create Contract
      </Button>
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
      <ContractForm
        visible={isModalVisible}
        contract={editingContract}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default ContractsPage;