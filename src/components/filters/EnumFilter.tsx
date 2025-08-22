import React from 'react';
import { Button, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;
type EnumFilterProps= {
    element:{title:string, dataIndex:string},
    options:string[],
    setSelectedKeys:any, 
    selectedKeys:any, 
    confirm:Function, 
    clearFilters:Function,
    callback:Function
   }
const EnumFilter: React.FC<EnumFilterProps> =  ({ element, options,setSelectedKeys, selectedKeys, confirm, clearFilters,callback }) => {
  const internalHandleFilter = (type: string, value: any) => {
    confirm({
      closeDropdown: true,
    });
    callback(element.dataIndex, value);

  };

    return(
        <div style={{ padding: 8 }}>
            <Select
              mode="multiple"
              placeholder={`Select ${element.title}`}
              value={selectedKeys[0]}
              onChange={value => setSelectedKeys(value ? [value] : [])}
              style={{ width: 188, marginBottom: 8, display: 'block' }}
            >
              {options.map(status => (
                <Option key={status} value={status}>{status}</Option>
              ))}
            </Select>
            <Button
              type="primary"
              onClick={() => internalHandleFilter(element.dataIndex, selectedKeys[0])}
              icon={<SearchOutlined />}
              size="small"
              style={{ width: 90, marginRight: 8 }}
            >
              Search
            </Button>
          <Button onClick={() => {
            clearFilters();
            internalHandleFilter(element.dataIndex, undefined);
          }} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </div>
    )
}

export default EnumFilter;
