import React from 'react';

export default function Logo({ className = "", style = {} }) {
  // Using the provided image logo from the public folder instead of the SVG
  return (
    <img
      src="/portagol_logo_traced.svg"
      alt="PORTAGOL Logo"
      className={className}
      style={{
        ...style,
        objectFit: 'contain'
      }}
    />
  );
}
