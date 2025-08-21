import React, { useEffect, useState } from 'react';
import { Building } from '../../interfaces/building';
import { getAllBuildings, createBuilding, removeBuilding, updateBuilding } from '../../services/buildingService';
import { Pagination } from '../../interfaces/pagination';
import { Table, Button, message } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import BuildingForm from '../../components/forms/BuildingForm';
import StringFilter from '../../components/filters/StringFilter';
import NumberFilter from '../../components/filters/NumberFilter';

const BuildingsPage: React.FC = () => {
  const [buildings, setBuildings] = useState<Pagination<Building>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchBuildings = async () => {
    const data = await getAllBuildings(currentPage, pageSize, filters);
    setBuildings(data);
  };

  useEffect(() => {
    fetchBuildings();
  }, [currentPage, pageSize, filters]);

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
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <NumberFilter
                                        {...props} 
                                        element= {{dataIndex:'id', title:'id'}} 
                                        handleFilter={handleFilter}
                                      />
    },
    {
      title: 'Direction',
      dataIndex: 'direction',
      key: 'direction',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <StringFilter 
                                        {...props} 
                                        element= {{dataIndex:'direction', title:'Direction'}} 
                                        handleFilter={handleFilter}
                                      />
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
      <div className="table-container">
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
      <BuildingForm
        open={isModalVisible}
        building={editingBuilding}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default BuildingsPage;