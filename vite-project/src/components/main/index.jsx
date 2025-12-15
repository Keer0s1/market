import React, { useEffect, useState } from "react";
import ProductCards from "../ProductCards";
import PromotionBanner from "../PromotionBanner";
import ScrollCatalog from "../scrollCatalog";
import Search from "../Search";
import style from "./style.module.css";
import { getProducts } from "../../api/products";

const Body = ({ searchQuery: propSearchQuery = "" }) => {
  const [allProducts, setAllProducts] = useState({});
  const [searchQuery, setSearchQuery] = useState(propSearchQuery);
  const [loading, setLoading] = useState(true);

  useEffect(() => setSearchQuery(propSearchQuery), [propSearchQuery]);

  const filteredProducts = Object.values(allProducts).filter((product) => {
    const q = searchQuery.toLowerCase();
    return (
      product.name?.toLowerCase().includes(q) ||
      product.brand?.toLowerCase().includes(q) ||
      product.price?.toLowerCase().includes(q) ||
      product.description?.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    (async () => {
      setLoading(true);
      const products = await getProducts();
      setAllProducts(products);
      setLoading(false);
    })();
  }, []);

  return (
    <div className={style.body}>
      <Search onSearch={setSearchQuery} productsCount={filteredProducts.length} />
      <PromotionBanner />
      <ScrollCatalog />
      {loading ? <div style={{padding: "50px", textAlign: "center"}}>Загрузка...</div> : <ProductCards products={filteredProducts} />}
      {filteredProducts.length === 0 && !loading && <div style={{padding: "50px", textAlign: "center", color: "#666"}}><h3>Товары не найдены</h3></div>}
    </div>
  );
};

export default Body;
