import React from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Product } from "../../types/Products";

interface Props {
  products: Product[];
  groupByType?: boolean;
  groupByBrand?: boolean;
  groupByCategory?: boolean;
}

interface GroupedRow {
  key: string;
  name: string;
  children?: Product[];
}

export const ProductsTable: React.FC<Props> = ({
  products,
  groupByType = false,
  groupByBrand = false,
  groupByCategory = false,
}) => {
  const groupBy = (arr: Product[], key: keyof Product): GroupedRow[] => {
    const grouped: Record<string, Product[]> = {};

    arr.forEach(item => {
      const groupKey = String(item[key] || "Unknown");
      if (!grouped[groupKey]) grouped[groupKey] = [];
      grouped[groupKey].push(item);
    });

    return Object.entries(grouped).map(([name, items], i) => ({
      key: `group-${i}`,
      name,
      children: items,
    }));
  };

  const getGroupedData = (): (Product | GroupedRow)[] => {
    if (groupByType) return groupBy(products, "product_type");
    if (groupByBrand) return groupBy(products, "brand");
    if (groupByCategory) return groupBy(products, "category");
    return products;
  };

  const isGrouped = groupByType || groupByBrand || groupByCategory;

  const columns: ColumnsType<Product | GroupedRow> = [
    Table.EXPAND_COLUMN,

    {
      title: "Image",
      dataIndex: "image_link",
      render: (image: string) =>
        image ? <img src={image} alt="product" style={{ width: 50, borderRadius: 4 }} /> : "—",
    },
    { title: "Name", dataIndex: "name" },
    { title: "Category", dataIndex: "category" },
    { title: "Brand", dataIndex: "brand" },
    { title: "Price", dataIndex: "price" },
    { title: "Product type", dataIndex: "product_type" },
  ];

  return (
    <Table<Product | GroupedRow>
      style={{ width: "100%" }}
      columns={columns}
      dataSource={getGroupedData()}
      rowKey={record => ("id" in record ? record.id : record.key)}
      expandable={
        isGrouped
          ? {
              rowExpandable: () => true,
            }
          : {
              expandedRowRender: (record: Product | GroupedRow) => {
                if ("product_colors" in record && record.product_colors && record.product_colors.length) {
                  return (
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      {record.product_colors.map((color, idx) => (
                        <div key={`${color.hex_value}-${idx}`} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              backgroundColor: color.hex_value,
                              border: "1px solid #ccc",
                            }}
                          />
                          <span>{color.colour_name || "Unnamed"}</span>
                        </div>
                      ))}
                    </div>
                  );
                }
                return <span>No colors available</span>;
              },
              rowExpandable: record => "children" in record ? false : true,
            }
      }
/>
  );
};
