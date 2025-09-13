import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaymentDetails.css";

export default function PaymentDetails() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState("");
  
  const handleBack = () => {
    navigate("/"); 
  };

  const handleContinue = () => {
    if (selectedOption) {
      console.log("Selected:", selectedOption);
      navigate("/ordersuccess");
      // You can navigate to success or order confirmation page here
    } else {
      alert("Please select a payment option");
    }
    

  
  };

  return (
    <div className="payment-root">
      {/* Top bar */}
      <div className="top-ash">
        <button className="back-button" onClick={handleBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="#222"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="top-title">Secure Payment</div>
      </div>

      {/* Payment options */}
      <div className="card">
        <div className="section-heading">Payment Options</div>

        {/* Credit / Debit Card */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="card"
            checked={selectedOption === "card"}
            onChange={(e) => setSelectedOption(e.target.value)}
          />
          <span>Credit / Debit Card</span>
          <div className="logos">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
              alt="Visa"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
            />
            
          </div>
        </label>

        {/* UPI */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="upi"
            checked={selectedOption === "upi"}
            onChange={(e) => setSelectedOption(e.target.value)}
          />
          <span>UPI</span>
          <div className="logos">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg"
              alt="UPI"
            />
          </div>
        </label>

        {/* Cash on Delivery */}
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={selectedOption === "cod"}
            onChange={(e) => setSelectedOption(e.target.value)}
          />
          <span>Cash on Delivery</span>
          <div className="logos">
            <img
              src="https://static.thenounproject.com/png/cash-on-delivery-icon-3485010-512.png"              alt="COD"
            />
          </div>
        </label>
      </div>

      {/* Statement */}
      <div className="statement">
        By proceeding, I agree to Razorpay's Privacy Notice Edit Preferences
      </div>

      {/* Bottom bar */}
      <div className="bottom-bar">
        <div className="order-value">
          <h3>Order Value</h3>
          ₹299.00</div>
        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}
