import React, { useState } from 'react';
import { Button, DatePicker } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import moment from 'moment';

type DateFilterProps = {
  title: string;
  setSelectedKeys: any;
  selectedKeys: any;
  confirm: Function;
  clearFilters: Function;
  callback:Function;
};

const DateFilter: React.FC<DateFilterProps> = ({
  title,
  setSelectedKeys,
  selectedKeys,
  confirm,
  clearFilters,
  callback
}) => {
  const [minDate, setMinDate] = useState<moment.Moment | null>(null);
  const [maxDate, setMaxDate] = useState<moment.Moment | null>(null);

  const internalHandleFilter = () => {
    const filterValue = {
      type: 'range',
      min: minDate ? minDate.toISOString() : null,
      max: maxDate ? maxDate.toISOString() : null,
    };
    setSelectedKeys([filterValue]);
    confirm({ closeDropdown: true });
    callback(title, filterValue);
  };

  const handleReset = () => {
    clearFilters();
    setMinDate(null);
    setMaxDate(null);
    setSelectedKeys([]);
    confirm({ closeDropdown: true });
  };

  return (
    <div style={{ padding: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ marginRight: 8 }}>Min</span>
        <DatePicker
          placeholder="Min"
          value={minDate}
          onChange={date => setMinDate(date)}
          style={{ width: '120px' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ marginRight: 8 }}>Max</span>
        <DatePicker
          placeholder="Max"
          value={maxDate}
          onChange={date => setMaxDate(date)}
          style={{ width: '120px' }}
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

export default DateFilter;
