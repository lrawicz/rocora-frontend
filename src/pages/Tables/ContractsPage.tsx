import React, { useEffect, useState } from 'react';
import { Contract, ContractStatus, CONTRACT_STATUSES } from '../../interfaces/contract';
import { getAllContracts, createContract, updateContract, removeContract } from '../../services/contractService';

import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import ContractForm from '../../components/forms/ContractForm';
import { Table, Button, Modal, message, Input, Select } from 'antd';
import { Pagination } from '../../interfaces/pagination';

const { Option } = Select;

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
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchContracts = async () => {
    const data = await getAllContracts(currentPage, pageSize, filters);
    setContracts(data);
  };

  useEffect(() => {
    fetchContracts();
  }, [currentPage, pageSize, filters]);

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

  const handleFilter = (dataIndex: string, value: any) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [dataIndex]: value,
    }));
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
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: any) => (
        <div style={{ padding: 8 }}>
          <Input
            placeholder={`Search tenant`}
            value={selectedKeys[0]}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => handleFilter('tenant', selectedKeys[0])}
            style={{ marginBottom: 8, display: 'block' }}
          />
          <Button
            type="primary"
            onClick={() => handleFilter('tenant', selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('tenant', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
      ),
    },
    {
      title: 'DNI',
      dataIndex: 'tenantDNI',
      key: 'tenantDNI',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: any) => (
        <div style={{ padding: 8 }}>
          <Input
            placeholder={`Search DNI`}
            value={selectedKeys[0]}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => handleFilter('tenantDNI', selectedKeys[0])}
            style={{ marginBottom: 8, display: 'block' }}
          />
          <Button
            type="primary"
            onClick={() => handleFilter('tenantDNI', selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('tenantDNI', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
      ),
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
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: any) => (
        <div style={{ padding: 8 }}>
          <Select
            placeholder="Select a status"
            value={selectedKeys[0]}
            onChange={value => setSelectedKeys(value ? [value] : [])}
            style={{ width: 188, marginBottom: 8, display: 'block' }}
          >
            {CONTRACT_STATUSES.map(status => (
              <Option key={status} value={status}>{status}</Option>
            ))}
          </Select>
          <Button
            type="primary"
            onClick={() => handleFilter('status', selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('status', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
      ),
    },
    {
      title: 'Location',
      dataIndex: ['location', 'name'],
      key: 'location',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: any) => (
        <div style={{ padding: 8 }}>
          <Input
            placeholder={`Search Location`}
            value={selectedKeys[0]}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => handleFilter('locationName', selectedKeys[0])}
            style={{ marginBottom: 8, display: 'block' }}
          />
          <Button
            type="primary"
            onClick={() => handleFilter('status', selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('location.name', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
      ),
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
      <div className="table-container">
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
      <ContractForm
        open={isModalVisible}
        contract={editingContract}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default ContractsPage;