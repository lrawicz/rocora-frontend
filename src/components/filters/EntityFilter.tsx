import React, { use, useEffect, useState } from 'react';
import { Input, Button, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import BaseService from '../../services/BaseService';
const { Option } = Select;

type EntityFilterProps= {
    element:{title:string, dataIndex:string},
    entityService:BaseService<any>,

    setSelectedKeys:any, 
    selectedKeys:any, 
    confirm:Function, 
    clearFilters:Function,

    callback:Function
   }
const EntityFilter: React.FC<EntityFilterProps> =  ({ element,entityService, setSelectedKeys, selectedKeys, confirm, clearFilters, callback }) => {
  const handleFilter = (type: string, value: any) => {
    confirm({closeDropdown: true});
    callback(value)
  };
  const [options, setOptions] = useState<any[]>([]) 
  useEffect(() => {
    entityService.getAllWithoutPagination().then(data => {
      setOptions(data.items)
    })
  },[])
    return(
        <div style={{ padding: 8 }}>
          <Select
              mode="multiple"
              placeholder={`Select ${element.title}`}
              value={selectedKeys[0]}
              onChange={value => setSelectedKeys(value ? [value] : [])}
              style={{ width: 188, marginBottom: 8, display: 'block' }}
            >
              {options.map(item => (
                <Option key={item.id} value={item.name}>{item.name}</Option>
              ))}
            </Select>
          <Button
            type="primary"
            onClick={() => handleFilter(element.dataIndex, selectedKeys[0])}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90, marginRight: 8 }}
          >
            Search
          </Button>
          <Button onClick={() => {
            clearFilters();
            handleFilter('direction', undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
    )
}

export default EntityFilter;
