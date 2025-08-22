import React from 'react';
import { Input, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

type StringFilterProps= {
    element:{title:string, dataIndex:string},
    setSelectedKeys:any, 
    selectedKeys:any, 
    confirm:Function, 
    clearFilters:Function,
    callback:Function
   }
const StringFilter: React.FC<StringFilterProps> =  ({ element, setSelectedKeys, selectedKeys, confirm, clearFilters, callback }) => {
  const handleFilter = (type: string, value: any) => {
    confirm({
      closeDropdown: true,
    });
    callback(element.dataIndex, value);
  };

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
            handleFilter(element.dataIndex, undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
    )
}

export default StringFilter;
