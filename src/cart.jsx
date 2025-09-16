import { useDispatch, useSelector } from "react-redux";
import {
  decreaseItemQuantity,
  increaseItemQuantity,
  removeFromCart,
  clearCart,
  addOrders,
} from "./Store";
import { useState } from "react";
import {
  applyDiscount,
  calculateTotal,
  getCouponDiscount,
} from "./discountUtil";
import "./cart.css";
import QRCode from "react-qr-code";
import emailjs from "emailjs-com"; // ✅ use emailjs-com instead of emailjs-browser
import confetti from "canvas-confetti";

function Cart() {
  const dispatch = useDispatch();
  let cartListItems = useSelector((state) => state.cart.items);

  let totalAmount = calculateTotal(cartListItems);

  // States
  let [buttonDiscount, setDiscount] = useState(0);
  let [couponCode, setCouponCode] = useState("");
  let [couponResult, setCouponResult] = useState({
    isvalid: false,
    discountpersent: 0,
    discountAmount: 0,
  });

  // Calculate discounts
  let buttonDiscountAmount = applyDiscount(totalAmount, buttonDiscount);
  let totalDiscount = buttonDiscountAmount + couponResult.discountAmount;
  let finalAmount = totalAmount - totalDiscount;

  // Apply Coupon
  const handleApplyCoupon = () => {
    const result = getCouponDiscount(couponCode, totalAmount);
    setCouponResult(result);
  };

  // Reset All Discounts
  const handleReset = () => {
    setDiscount(0);
    setCouponResult({ isvalid: false, discountpersent: 0, discountAmount: 0 });
    setCouponCode("");
  };

  const [paymentMethod, setPaymentMethod] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const template_params = {
    order_id: new Date().getTime(),
    orders: cartListItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      shipping: 50,
      tax: 18,
      total: finalAmount.toFixed(2),
    },
    email: customerEmail,
  };

  // Send Email
  let handleCheckOut = () => {
    if (!customerEmail) {
      alert("Please enter your email");
      return;
    } else {
      emailjs
        .send(
          "service_5e706fe", // 🔑 replace with your EmailJS service ID
          "template_i8bu9dr", // 🔑 replace with your EmailJS template ID
          template_params,
          "6iP0PfIZmuB8lR8k" // 🔑 replace with your EmailJS public key
        )
        .then(() => {
          alert("Email sent successfully");
        })
        .catch(() => {
          alert("Email sending failed");
        });
    }
  };

  // Complete purchase
  let handleCompletePurchase = () => {
    const orderId = new Date().getTime();
    let purchaseDetails = {
      orderId: orderId,
      date: new Date().toLocaleDateString(),
      items: [...cartListItems],
      totalAmount: totalAmount,
      netAmount: finalAmount,
    };

    // Save order & clear cart
    dispatch(clearCart());
    dispatch(addOrders(purchaseDetails));

    alert(`Purchase completed successfully! Order ID: ${orderId}`);
  };

  let cartList = cartListItems.map((item) => (
    <li key={item.name} className="cart-item">
      <img
        src={item.imageUrl || item.img || item.Imageurl} // ✅ flexible image handling
        alt={item.name}
        width="100"
        height="100"
      />

      <div className="title">
        {item.name} - ${item.price} × {item.quantity}
      </div>
      <div className="qty">
        <button
          className="plus"
          type="button"
          style={{ backgroundColor: "lightblue" }}
          onClick={() => dispatch(increaseItemQuantity(item))}
        >
          +
        </button>
        <button
          className="minus"
          type="button"
          style={{ backgroundColor: "lightcoral" }}
          onClick={() => dispatch(decreaseItemQuantity(item))}
        >
          -
        </button>
      </div>
      <button
        className="remove-btn"
        type="button"
        onClick={() => dispatch(removeFromCart(item))}
      >
        Remove
      </button>
    </li>
  ));

  return (
    <>
      <div className="main-container">
        {/* Left Column: Cart Items */}
        <div className="cart-items-section">
          {cartListItems.length === 0 ? (
            <p style={{ color: "gray", fontSize: "18px" }}>
              Your cart is empty
            </p>
          ) : (
            <ul>{cartList}</ul>
          )}
        </div>

        {/* Right Column: Price Details */}
        <div className="price-details-card">
          {/* Discounts */}
          <div className="discount-card">
            <h3> 🏷️ Discounts</h3>
            <div className="coupon-row">
              <button onClick={() => {setDiscount(10);confetti({
                  particleCount: 600,
                  spread: 90,
                  origin: { y: 0.6 },
                });
              }} className="coupon-btn">
                      💸 10% Off
              </button>
              <button onClick={() => {setDiscount(20);confetti({
                  particleCount: 600,
                  spread: 90,
                  origin: { y: 0.6 },
                });
              }} className="coupon-btn">
                🎉 20% Off
              </button>
              <button onClick={() => {setDiscount(30);confetti({
                  particleCount: 600,
                  spread: 90,
                  origin: { y: 0.6 },
                });
              }} className="coupon-btn">
                🏆 30% Off
              </button>
              <button onClick={handleReset} className="reset-btn">
                🔄 Reset
              </button>
            </div>
          </div>

          {/* Coupon Code */}
          <div className="coupon-card">
            <h3> 🎟️ Apply Coupon</h3>
            <div className="coupon-apply">
              <input
                type="text"
                placeholder="Enter the coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button onClick={() => {handleApplyCoupon();confetti({
                  particleCount: 600,
                  spread: 90,
                  origin: { y: 0.6 },
                });}}>Apply</button>
            </div>
            {couponResult.isvalid ? (
              <h3>
                Coupon "{couponCode}" applied: {couponResult.discountpersent}% off
                (${couponResult.discountAmount.toFixed(2)})
              </h3>
            ) : (
              couponCode && (
                <h3 style={{ color: "red" }}>Invalid coupon code</h3>
              )
            )}
          </div>

          {/* Price Details */}
          <div className="summary-card">
            <h3>Price Details</h3>
            <div className="price-row">
              <span>Total Amount:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Discount Amount:</span>
              <span>${totalDiscount.toFixed(2)}</span>
            </div>
            <div className="separator"></div>
            <div className="price-row final-amount-row">
              <span>Final Amount:</span>
              <span>${finalAmount.toFixed(2)}</span>
            </div>
            <div>
              <label>Enter Your Gmail to receive order confirmation:</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            <div>
              <h3>Select Payment Method</h3>
              <button onClick={() => setPaymentMethod("qr")}>QR code</button>
              <button onClick={() => setPaymentMethod("card")}>
                Credit/Debit Card
              </button>
            </div>
            {paymentMethod === "qr" && (
              <div>
                <h4>Scan UPI to pay Rs.{finalAmount.toFixed(2)}</h4>
                <QRCode
                  value={`upi://pay?pa=6303431002@ybl&pn=HariStore&am=${finalAmount.toFixed(
                    2
                  )}&cu=INR`}
                  size={200}
                ></QRCode>
                <p>UPI ID: 6303431002@ybl</p>
              </div>
            )}
            <button 
            onClick={()=>{
              if(!customerEmail){
                alert("Please enter your email to proceed");
                return;
              }
            
                handleCompletePurchase();
                handleCheckOut();
              }}
              disabled={cartListItems.length === 0 }
              className="complete-purchase-btn"
            >
              Complete Purchase
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
