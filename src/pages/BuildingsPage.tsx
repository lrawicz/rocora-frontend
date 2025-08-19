import React, { useEffect, useState } from 'react';
import { Building } from '../interfaces/building';
import { getAllBuildings, createBuilding, removeBuilding, updateBuilding } from '../services/buildingService';
import { Pagination } from '../interfaces/pagination';
import { Table, Button, Modal, message } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import BuildingForm from '../components/forms/BuildingForm';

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
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);

  const fetchBuildings = async () => {
    const data = await getAllBuildings(currentPage, pageSize);
    setBuildings(data);
  };

  useEffect(() => {
    fetchBuildings();
  }, [currentPage, pageSize]);

  const handleCreate = () => {
    setEditingBuilding(null);
    setIsModalVisible(true);
  };

  const handleEdit = (building: Building) => {
    setEditingBuilding(building);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await removeBuilding(id);
      message.success('Building deleted successfully');
      fetchBuildings();
    } catch (error) {
      message.error('Failed to delete building');
    }
  };

  const handleSave = async (building: Building) => {
    try {
      if (editingBuilding) {
        await updateBuilding(editingBuilding.id, building.direction);
        message.success('Building updated successfully');
      } else {
        await createBuilding(building.direction);
        message.success('Building created successfully');
      }
      setIsModalVisible(false);
      fetchBuildings();
    } catch (error) {
      message.error('Failed to save building');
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
      title: 'Direction',
      dataIndex: 'direction',
      key: 'direction',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text: string, record: Building) => (
        <div>
          <EditOutlined style={{ fontSize: '20px', cursor: 'pointer' }} onClick={() => handleEdit(record)} />
          <DeleteOutlined style={{ fontSize: '20px', marginLeft: '10px', cursor: 'pointer' }} onClick={() => handleDelete(record.id)} />
        </div>
      ),
    }
  ];

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <h1>Buildings</h1>
      <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginBottom: '20px' }}>
        Create Building
      </Button>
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
      <BuildingForm
        visible={isModalVisible}
        building={editingBuilding}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default BuildingsPage;