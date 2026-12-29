function ProductCard({ name, price, description }) {
  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p>{description}</p>
      <p>Price: {price} DH</p>
    </div>
  );
}

export default ProductCard;