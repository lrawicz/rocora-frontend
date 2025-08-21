import React from 'react';
import { Input, Button, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;
type StringFilterProps= {
    element:{title:string, dataIndex:string},
    setSelectedKeys:any, 
    selectedKeys:any, 
    confirm:Function, 
    clearFilters:Function,
    handleFilter:Function
   }
const StringFilter: React.FC<StringFilterProps> =  ({ element, setSelectedKeys, selectedKeys, confirm, clearFilters, handleFilter }) => {
  // const handleFilter = (type: string, value: any) => {
  //   confirm({
  //     closeDropdown: true,
  //   });
  // };

    return(
        <div style={{ padding: 8 }}>
          <Input
              placeholder={`Search ${element.title}`}
              value={selectedKeys[0]}
              onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
              onPressEnter={() => handleFilter(element.dataIndex, selectedKeys[0])}
              style={{ marginBottom: 8, display: 'block' }}
            />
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

export default StringFilter;
