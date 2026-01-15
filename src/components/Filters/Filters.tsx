import { Select, Space } from "antd";
import React from "react";

interface Props {
  brands: string[];
  tags: string[];
  selectedBrands: string[];
  selectedTags: string[];
  setSelectedBrands: (brands: string[]) => void;
  setSelectedTags: (tags: string[]) => void;
}

export const Filters: React.FC<Props> = ({
  brands,
  tags,
  selectedBrands,
  selectedTags,
  setSelectedBrands,
  setSelectedTags,
}) => (
  <Space>
    <Select
      mode="multiple"
      placeholder="Select brands"
      options={brands.map(b => ({ label: b, value: b }))}
      value={selectedBrands}
      onChange={setSelectedBrands}
      style={{ width: 200 }}
    />
    <Select
      mode="multiple"
      placeholder="Select tags"
      options={tags.map(t => ({ label: t, value: t }))}
      value={selectedTags}
      onChange={setSelectedTags}
      style={{ width: 200 }}
    />
  </Space>
);
