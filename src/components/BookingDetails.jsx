import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingDetails.css";

export default function BookingDetails() {
  const navigate = useNavigate();
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today.toDateString());
  const [selectedTime, setSelectedTime] = useState("");

  const handleBack = () => {
    if (window.history.length > 1) window.history.back();
    else console.log("Back clicked");
  };

  const handlePayNow = () => {
    navigate("/payment");
  };

  // Generate next 10 days (including today)
  const dates = Array.from({ length: 10 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() + i);
    return d;
  });

  // Format as "Thu | 11 Sep"
  const formatDate = (date) => {
    return date
      .toLocaleDateString("en-GB", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      })
      .replace(",", "")
      .replace(" ", " | ");
  };

  // Generate time slots (10 AM - 5 PM)
  const generateTimeSlots = (date) => {
    const slots = [];
    for (let hour = 10; hour < 17; hour++) {
      const start = new Date(date);
      start.setHours(hour, 0, 0, 0);

      const end = new Date(date);
      end.setHours(hour + 1, 0, 0, 0);

      slots.push({ start, end });
    }
    return slots;
  };

  const [timeSlots, setTimeSlots] = useState(generateTimeSlots(today));

  // Update times when date changes
  useEffect(() => {
    const dateObj = new Date(selectedDate);
    setTimeSlots(generateTimeSlots(dateObj));

    const now = new Date();

    // Auto-select default upcoming time
    const firstValid = generateTimeSlots(dateObj).find(
      (slot) =>
        dateObj.toDateString() !== today.toDateString() || slot.end > now
    );
    setSelectedTime(firstValid ? slotToLabel(firstValid) : "");
  }, [selectedDate]);

  // Format slot into label "10am - 11am"
  const slotToLabel = (slot) => {
    const fmt = (d) =>
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    return `${fmt(slot.start)} - ${fmt(slot.end)}`;
  };

  return (
    <div className="booking-details-root">
      {/* Top bar */}
      <div className="top-ash">
        <button
          className="back-button"
          onClick={handleBack}
          aria-label="Go Back"
        >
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
        <div className="top-title">Booking Details</div>
      </div>

      {/* White card */}
      <div className="card">
        {/* Order Summary */}
        <div className="section order-summary">
          <div className="section-heading">Order Summary</div>

          <div className="mode-row">
            <span className="mode-label">Mode :</span>
            <span className="mode-value">Pickup</span>
          </div>

          <div className="location-row">
            <div className="location-left">
              <svg
                className="icon pin"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
                  stroke="#555"
                  strokeWidth="1.5"
                />
                <path
                  d="M20.24 9.43C20.24 15 12 23 12 23s-8.24-8-8.24-13.57A8.24 8.24 0 0 1 12 1a8.24 8.24 0 0 1 8.24 8.43z"
                  stroke="#555"
                  strokeWidth="1.2"
                />
              </svg>
              <div className="address">
                <div>Electronic City, Bengaluru,</div>
                <div>Karnataka</div>
              </div>
            </div>

            <button className="edit-address" aria-label="Edit Address">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 21v-3.75L14.81 5.44a1.5 1.5 0 0 1 2.12 0l1.63 1.63a1.5 1.5 0 0 1 0 2.12L6.75 20.99H3z"
                  stroke="#333"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Bill Summary */}
        <div className="section bill-summary">
          <div className="section-heading">Bill Summary</div>

          <div className="row item-total">
            <div className="label">Item Total (Incl. of taxes)</div>
            <div className="values">
              <div className="price-current">₹299.00</div>
              <div className="price-old">₹399</div>
            </div>
          </div>

          <div className="row coupon">
            <button className="coupon-link">Coupon Discount</button>
            <div className="coupon-value">- ₹0</div>
          </div>

          <div className="dashed-sep"></div>

          <div className="row grand-total">
            <div className="grand-label">Grand Total</div>
            <div className="grand-amount">₹299.00</div>
          </div>
        </div>
      </div>

      {/* Pay Now button */}
      <div className="pay-now-container">
        <button className="pay-now-btn" onClick={handlePayNow}>
          Pay Now
        </button>
      </div>

      {/* Date selection */}
      <div className="card1">
        <div className="section order-summary">
          <div className="section-heading">Select Date</div>
          <div className="date-container">
            {dates.map((date) => (
              <div
                key={date.toISOString().split("T")[0]}
                className={`date-box ${
                  selectedDate === date.toDateString() ? "selected" : ""
                }`}
                onClick={() => setSelectedDate(date.toDateString())}
              >
                {formatDate(date)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Time selection */}
      <div className="card2">
        <div className="section order-summary">
          <div className="section-heading">Select Time</div>
          <div className="time-container">
            {timeSlots.map((slot) => {
              const now = new Date();
              const isDisabled =
                selectedDate === today.toDateString() && slot.end <= now;
              const label = slotToLabel(slot);

              return (
                <div
                  key={label}
                  className={`time-box ${
                    selectedTime === label ? "selected" : ""
                  } ${isDisabled ? "disabled" : ""}`}
                  onClick={() =>
                    !isDisabled && setSelectedTime(label)
                  }
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
