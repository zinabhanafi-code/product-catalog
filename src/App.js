
import Header from './components/Header';
import ProductCard from './components/ProductCard';
function App() {
  return (
    <div>
      <Header />
      <h1>Product Catalog</h1>

      <ProductCard
        name="Laptop"
        price={5000}
        description="High performance laptop"
      />

      <ProductCard
        name="Phone"
        price={3000}
        description="Smartphone with excellent camera"
      />
    </div>
  );
}

export default App;
