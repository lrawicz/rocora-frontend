import React from 'react';
import { Input, Button, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;
type EnumFilterProps= {
    title:string
    options:string[],
    setSelectedKeys:any, 
    selectedKeys:any, 
    confirm:Function, 
    clearFilters:Function }
const EnumFilter: React.FC<EnumFilterProps> =  ({ title,setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
  const handleFilter = (type: string, value: any) => {
    confirm({
      closeDropdown: true,
    });
  };

    return(
        <div style={{ padding: 8 }}>
          <Input
              placeholder={`Search ${title}`}
              value={selectedKeys[0]}
              onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
              onPressEnter={() => handleFilter(title, selectedKeys[0])}
              style={{ marginBottom: 8, display: 'block' }}
            />
          <Button
            type="primary"
            onClick={() => handleFilter('direction', selectedKeys[0])}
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

export default EnumFilter;
