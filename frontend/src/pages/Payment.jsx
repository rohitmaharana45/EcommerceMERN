import { Link } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
  return (
    <div className="payment-page">
      <div className="payment-success">
        <div className="success-icon">✓</div>
        <h1>Payment Successful!</h1>
        <p>Your order has been placed successfully.</p>
        <p>You will receive a confirmation email shortly.</p>
        <div className="payment-actions">
          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
          <Link to="/dashboard" className="view-orders">
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Payment;
