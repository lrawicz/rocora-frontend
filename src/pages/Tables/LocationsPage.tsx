import React, { useEffect, useState } from 'react';
import { Location, LOCATION_STATUSES } from '../../interfaces/location';
import { getAllLocations, createLocation, updateLocation, removeLocation } from '../../services/locationService';

import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import LocationForm from '../../components/forms/LocationForm';
import { Table, Button, message } from 'antd';
import { Pagination } from '../../interfaces/pagination';
import StringFilter from '../../components/filters/StringFilter';
import EnumFilter from '../../components/filters/EnumFilter';
import NumberFilter from '../../components/filters/NumberFilter';

const LocationsPage: React.FC = () => {
  const [locations, setLocations] = useState<Pagination<Location>>({
      items: [],
      total: 0,
      page: 0,
      limit: 0
    });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchLocations = async () => {
    const data = await getAllLocations(currentPage, pageSize, filters);
    setLocations(data);
  };

  useEffect(() => {
    fetchLocations();
  }, [currentPage, pageSize, filters]);

  const handleCreate = () => {
    setEditingLocation(null);
    setIsModalVisible(true);
  };

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await removeLocation(id);
      message.success('Location deleted successfully');
      fetchLocations();
    } catch (error) {
      message.error('Failed to delete location');
    }
  };

  const handleSave = async (location: Location) => {
    try {
      const data:any = {...location}
      delete data["building"]
      if (editingLocation) {
        await updateLocation(editingLocation.id, data);
        message.success('Location updated successfully');
      } else {
        await createLocation(data);
        message.success('Location created successfully');
      }
      setIsModalVisible(false);
      fetchLocations();
    } catch (error) {
      message.error('Failed to save location');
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
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <StringFilter 
                                      {...props} 
                                      element={{dataIndex:'name', title:'Name'}}
                                      />

    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
      filterDropdown: (props: any) => <EnumFilter 
                                      options={LOCATION_STATUSES} 
                                      {...props} 
                                      element={{dataIndex:'name', title:'Name'}}
                                      />
      
    },
    {
      title: 'Building',
      dataIndex: ['building', 'direction'],
      key: 'building',
    },
    //  ...getTextFilterProps('name', handleFilter),
    
    {
      title: 'Actions',
      key: 'actions',
      render: (text: string, record: Location) => (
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
      <h1>Locations</h1>
      <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginBottom: '20px' }}>
        Create Location
      </Button>
      <div className="table-container">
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
      <LocationForm
        open={isModalVisible}
        location={editingLocation}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default LocationsPage;