import React, { useState } from 'react';
import { Button, InputNumber } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

type NumberFilterProps = {
  element: { title: string; dataIndex: string };
  setSelectedKeys: any;
  selectedKeys: any;
  confirm: Function;
  clearFilters: Function;
  callback:Function;
};

const NumberFilter: React.FC<NumberFilterProps> = ({
  element,
  setSelectedKeys,
  selectedKeys,
  confirm,
  clearFilters,
  callback,
}) => {
  const [minRange, setMinRange] = useState<number | null>(null);
  const [maxRange, setMaxRange] = useState<number | null>(null);

  const internalHandleFilter = () => {
    const filterValue = { type: 'range', min: minRange, max: maxRange };
    setSelectedKeys([filterValue]);
    confirm({ closeDropdown: true });
    callback(element.dataIndex, JSON.stringify(filterValue));
  };

  const handleReset = () => {
    clearFilters();
    setMinRange(null);
    setMaxRange(null);
    setSelectedKeys([]);
    confirm({ closeDropdown: true });
  };

  return (
    <div style={{ padding: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ marginRight: 8 }}>Min</span>
        <InputNumber
          placeholder="Min"
          value={minRange}
          onChange={value => setMinRange(value)}
          style={{ width: '100px' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ marginRight: 8 }}>Max</span>
        <InputNumber
          placeholder="Max"
          value={maxRange}
          onChange={value => setMaxRange(value)}
          style={{ width: '100px' }}
        />
      </div>

      <Button
        type="primary"
        onClick={internalHandleFilter}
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
};

export default NumberFilter;
