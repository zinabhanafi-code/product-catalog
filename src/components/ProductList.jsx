
import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 5000,
      description: "High performance laptop"
    },
    {
      id: 2,
      name: "Phone",
      price: 3000,
      description: "Smartphone with excellent camera"
    },
    {
      id: 3,
      name: "Headphones",
      price: 500,
      description: "Wireless headphones"
    }
  ];

  return (
    <div>
      <h2>Product List</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default ProductList;
