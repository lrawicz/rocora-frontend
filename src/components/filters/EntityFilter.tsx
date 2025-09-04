import React, { useEffect, useState } from 'react';
import { Button, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import BaseService from '../../services/BaseService';
const { Option } = Select;

interface EntityFilterProps<T extends { [key: string]: any }> {
    element: { title: string, dataIndex: string };
    entityService: BaseService<T>;
    valueKey?: keyof T;
    displayKey?: keyof T;

    setSelectedKeys: (keys: (string | number)[]) => void;
    selectedKeys: (string | number)[];
    confirm: (param?: { closeDropdown?: boolean }) => void;
    clearFilters?: () => void;

    callback: (dataIndex: string, value: any) => void;
}

const EntityFilter = <T extends { [key: string]: any }>({ 
    element,
    entityService, 
    setSelectedKeys, 
    selectedKeys, 
    confirm, 
    clearFilters, 
    callback,
    valueKey = 'id',
    displayKey = 'name'
}: EntityFilterProps<T>) => {
  const [options, setOptions] = useState<T[]>([]);

  useEffect(() => {
    entityService.getAllWithoutPagination().then(data => {
      setOptions(data.items);
    });
  }, [entityService]);

  const handleSearch = (value: any) => {
    callback(element.dataIndex, value);
    confirm({ closeDropdown: true });
  };

  const handleReset = () => {
    if (clearFilters) {
      clearFilters();
    }
    setSelectedKeys([]);
    callback(element.dataIndex, undefined);
    confirm({ closeDropdown: true });
  };

  return (
    <div style={{ padding: 8 }}>
      <Select
          mode="multiple"
          allowClear
          placeholder={`Select ${element.title}`}
          value={selectedKeys}
          onChange={value => setSelectedKeys(value)}
          style={{ width: 188, marginBottom: 8, display: 'block' }}
      >
        {options.map(item => (
          <Option key={item[valueKey as string]} value={item[valueKey as string]}>
            {item[displayKey as string]}
          </Option>
        ))}
      </Select>
      <Button
        type="primary"
        onClick={() => handleSearch(selectedKeys)}
        icon={<SearchOutlined />}
        size="small"
        style={{ width: 90, marginRight: 8 }}
      >
        Search
      </Button>
      <Button onClick={handleReset} size="small" style={{ width: 90 }}>
        Reset
      </Button>
    </div>
  );
}

export default EntityFilter;
