import { Link } from 'react-router-dom';
import ProductList from '../components/products/ProductList';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Our Store</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <ProductList />
      </section>
    </div>
  );
};

export default Home;
