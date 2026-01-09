import { useDispatch } from 'react-redux';
import { updateCartItem, removeFromCart } from '../../features/cart/cartSlice';
import './CartItem.css';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(item._id));
    } else {
      dispatch(updateCartItem({ itemId: item._id, quantity: newQuantity }));
    }
  };

  return (
    <div className="cart-item">
      <img
        src={item.product?.image || 'https://via.placeholder.com/100'}
        alt={item.product?.name}
        className="cart-item-image"
      />
      <div className="cart-item-details">
        <h3>{item.product?.name || item.name}</h3>
        <p>${item.price}</p>
      </div>
      <div className="cart-item-controls">
        <button onClick={() => handleQuantityChange(item.quantity - 1)}>
          −
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => handleQuantityChange(item.quantity + 1)}>
          +
        </button>
      </div>
      <div className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
      <button
        className="cart-item-remove"
        onClick={() => dispatch(removeFromCart(item._id))}
      >
        ×
      </button>
    </div>
  );
};

export default CartItem;
