import React from 'react';

const steps = ["Scheduled", "In Progress", "Completed"];

export default function TrackOrder({ status }) {
  return (
    <div className="timeline">
      {steps.map((step, i) => {
        const activeIndex = steps.indexOf(status);
        return (
          <div key={i} className={`step ${i <= activeIndex ? "active" : ""}`}>
            <span className="dot"></span>
            <p>{step}</p>
          </div>
        );
      })}
    </div>
  );
}
