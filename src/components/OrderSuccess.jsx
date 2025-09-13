import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import "./OrderSuccess.css";

export default function OrderSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
      });
    }, 1000);
  }, []);

  return (
    <div className="success-page">
      {/* Circle animation with checkmark */}
      <div className="circle-wrapper">
        <div className="circle-pulse"></div>
        <div className="circle-main">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 52 52"
            className="checkmark-svg"
          >
            <path
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 27l7 7 16-16"
            />
          </svg>
        </div>
      </div>

      {/* Success message */}
      <h1>Booking Confirmed!</h1>
      <p className="subtitle">Your payment has been successfully processed 🎉</p>

      {/* Info Section */}
      <div className="info-box">
  <p><span className="label">Total Payment</span><span className="value">Rs.299/-</span></p>
  <p><span className="label">Payment Method</span><span className="value">Credit Card</span></p>
  <p><span className="label">Date</span><span className="value">Sep 12, 2025</span></p>
   <p><span className="label">Refernce Number</span><span className="value">1234567890</span></p>
</div>


      {/* Button */}
       <button className="book-btn" onClick={() => navigate("/vmb")}>
        View My Bookings
      </button>
      <button className="home-btn" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}
