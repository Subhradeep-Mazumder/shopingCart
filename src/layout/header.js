import React from 'react';
import '../style.css';

export default function Header({ heading }) {
  return (
    <div className="Header_container">
      <h1>{heading}</h1>
    </div>
  );
}
