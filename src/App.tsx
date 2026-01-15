import React, { useEffect, useState } from "react";
import { Spin, Alert, Space } from "antd";
import { ProductsTable } from "./components/Table/Table";
import { GroupToggles } from "./components/GroupToggles/GroupToggles";
import { Filters } from "./components/Filters/Filters";
import type { Product } from "./types/Products";
import { getProducts } from "./services/makeupAPI";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [groupByType, setGroupByType] = useState(false);
  const [groupByBrand, setGroupByBrand] = useState(false);
  const [groupByCategory, setGroupByCategory] = useState(false);

  const [brands, setBrands] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getProducts();
        setProducts(data);

        const uniqueBrands = Array.from(new Set(data.map((p: Product) => p.brand).filter(Boolean))) as string[];
        setBrands(uniqueBrands);

        const uniqueTags = Array.from(new Set(data.map((p: Product) => p.product_type).filter(Boolean))) as string[];
        setTags(uniqueTags);

      } catch {
        setError("Error loading products");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredProducts = products.filter(
    p =>
      (selectedBrands.length
        ? p.brand && selectedBrands.includes(p.brand)
        : true) &&
      (selectedTags.length
        ? p.product_type && selectedTags.includes(p.product_type)
        : true)
  );

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Space orientation="vertical" style={{ marginBottom: 16 }}>
        <GroupToggles
          groupByType={groupByType}
          groupByBrand={groupByBrand}
          groupByCategory={groupByCategory}
          setGroupByType={setGroupByType}
          setGroupByBrand={setGroupByBrand}
          setGroupByCategory={setGroupByCategory}
        />
        <Filters
          brands={brands}
          tags={tags}
          selectedBrands={selectedBrands}
          selectedTags={selectedTags}
          setSelectedBrands={setSelectedBrands}
          setSelectedTags={setSelectedTags}
        />
      </Space>

      {error && (
        <Alert type="error" title={error} style={{ marginBottom: 16 }} />
      )}
      {loading ? (
        <Spin size="large" />
      ) : (
        <ProductsTable
          products={filteredProducts}
          groupByType={groupByType}
          groupByBrand={groupByBrand}
          groupByCategory={groupByCategory}
        />
      )}
    </div>
  );
};

export default App;
