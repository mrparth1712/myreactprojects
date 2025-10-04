import React from "react";
import "./Card.css";

export default function Card({ title, color, barValue, value, png: Icon }) {
  return (
    <div className="Card" style={{ background: color.background, boxShadow: color.boxShadow }}>
      <div className="content">
        <div className="progress-wrapper">
          <div className="circular-progress">
            <svg>
              <circle className="bg" cx="40" cy="40" r="36"></circle>
              <circle
                className="fg"
                cx="40"
                cy="40"
                r="36"
                style={{
                  strokeDasharray: `${(barValue * 226) / 100}, 226`,
                }}
              ></circle>
            </svg>
            <div className="progress-value">{barValue}%</div>
          </div>
        </div>
        <div className="info">
          <h3>{value}</h3>
          <p>{title}</p>
          <p>Last 24 Hours</p>
        </div>
        <div className="icon">
          <Icon size="24" />
        </div>
      </div>
    </div>
  );
}