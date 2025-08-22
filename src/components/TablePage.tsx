
import React, { useEffect, useState } from 'react';
import { Table, Button, message, TableProps } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Pagination } from '../interfaces/pagination';
import  BaseService  from '../services/BaseService';

interface TablePageProps<T extends { id: number }> {
  service: BaseService<T>;
  columns: (handleFilter: (dataIndex: string, value: any) => void) => TableProps<T>['columns'];
  formComponent: React.FC<any>;
  pageTitle: string;
  entityName: string;
  prepareDataForSave?: (data: T) => any;
}

const TablePage = <T extends { id: number }>({
  service,
  columns,
  formComponent: FormComponent,
  pageTitle,
  entityName,
  prepareDataForSave,
}: TablePageProps<T>) => {
  const [data, setData] = useState<Pagination<T>>({
    items: [],
    total: 0,
    page: 0,
    limit: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const fetchData = async () => {
    try {
      const result = await service.getAll(currentPage, pageSize, filters);
      setData(result);
    } catch (error) {
      message.error(`Failed to fetch ${entityName.toLowerCase()}s`);
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize, filters]);

  const handleCreate = () => {
    setEditingItem(null);
    setIsModalVisible(true);
  };

  const handleEdit = (item: T) => {
    setEditingItem(item);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await service.remove(id);
      message.success(`${entityName} deleted successfully`);
      fetchData();
    } catch (error) {
      message.error(`Failed to delete ${entityName.toLowerCase()}`);
    }
  };

  const handleSave = async (item: T) => {
    try {
      const dataToSave = prepareDataForSave ? prepareDataForSave(item) : item;
      if (editingItem) {
        await service.update(editingItem.id, dataToSave);
        message.success(`${entityName} updated successfully`);
      } else {
        await service.create(dataToSave);
        message.success(`${entityName} created successfully`);
      }
      setIsModalVisible(false);
      fetchData();
    } catch (error) {
      message.error(`Failed to save ${entityName.toLowerCase()}`);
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

  const handleTableChange = (pagination: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const tableColumns = columns(handleFilter);

  const actionColumn = {
    title: 'Actions',
    key: 'actions',
    fixed: 'right' as const,
    render: (text: string, record: T) => (
      <div>
        <EditOutlined style={{ fontSize: '20px', cursor: 'pointer' }} onClick={() => handleEdit(record)} />
        <DeleteOutlined style={{ fontSize: '20px', marginLeft: '10px', cursor: 'pointer' }} onClick={() => handleDelete(record.id)} />
      </div>
    ),
  };

  return (
    <div>
      <h1>{pageTitle}</h1>
      <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate} style={{ marginBottom: '20px' }}>
        Create {entityName}
      </Button>
      <div className="table-container">
        <Table
          dataSource={data.items}
          columns={[...(tableColumns ?? []), actionColumn]}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: data.total,
          }}
          onChange={handleTableChange}
        />
      </div>
      <FormComponent
        open={isModalVisible}
        onSave={handleSave}
        onCancel={handleCancel}
        // Pass the editing item to the form with a prop name that the form expects
        // This is a bit of a convention, assuming the form takes a prop named after the entity
        {...{ [entityName.toLowerCase()]: editingItem }}
      />
    </div>
  );
};

export default TablePage;
