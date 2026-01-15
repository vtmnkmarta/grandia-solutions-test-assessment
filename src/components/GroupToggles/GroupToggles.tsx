import { Switch, Space } from "antd";
import React from "react";

interface GroupTogglesProps {
  groupByType: boolean;
  groupByBrand: boolean;
  groupByCategory: boolean;
  setGroupByType: (value: boolean) => void;
  setGroupByBrand: (value: boolean) => void;
  setGroupByCategory: (value: boolean) => void;
}

export const GroupToggles: React.FC<GroupTogglesProps> = ({
  groupByType,
  groupByBrand,
  groupByCategory,
  setGroupByType,
  setGroupByBrand,
  setGroupByCategory,
}) => {
  return (
    <Space>
      <span>Group by Type</span>
      <Switch checked={groupByType} onChange={setGroupByType} />

      <span>Group by Brand</span>
      <Switch checked={groupByBrand} onChange={setGroupByBrand} />

      <span>Group by Category</span>
      <Switch checked={groupByCategory} onChange={setGroupByCategory} />
    </Space>
  );
};
