import { useSelector } from "react-redux";
import './orders.css'; // Make sure you have this line to link your CSS

function Orders() {
  let orderDetails = useSelector((globalState) => globalState.orders);

  return (
    <div className="orders-container">
      <h1>This is Orders page</h1>
      
      {orderDetails.map((purchase, index) => (
        <div key={index} className="order-card">
          <p className="order-summary">
            Date: <strong>{purchase.date}</strong> | Amount: <strong>{purchase.totalAmount}</strong>
          </p>
          
          <h2>Items:</h2>
          <ul className="order-items">
            {purchase.items.map((item, i) => (
              <li key={i} className="order-item">
                <strong>{item.name}</strong> - <span className="price">{item.price}</span> - {item.description}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Orders;