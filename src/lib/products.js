import products from "../../public/product.json";

// Local data: no self-fetch to the live site, so pages cannot crash
// when the deployment URL or network changes.
export const getProducts = () => products;

export const getProduct = (id) =>
  products.find((item) => String(item.id) === String(id));
