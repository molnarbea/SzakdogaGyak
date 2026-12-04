import { useProductContext } from "../contexts/ProductContext";
import Product from "./Product";

function Products() {
  const { productsList, load, error } = useProductContext();

  if (load) {
    return (
      <p>
        <i>Termékek betöltése</i>
      </p>
    );
  }
  if (error) {
    return (
      <p>
        <i>{error}</i>
      </p>
    );
  }

  const orderedProducts = [...productsList].sort(
    (left, right) =>
      Number(right.title === "AK-47 Redline") -
      Number(left.title === "AK-47 Redline")
  );

  return (
    <>
      {orderedProducts.map((product) => {
        return <Product product={product} key={product.id} />;
      })}
    </>
  );
}

export default Products;
