import React from "react";

function CustomButton({ type = "submit", label, onClick, className, variant= "primary"}) {
  return (
    <button type={type} onClick={onClick} className={`btn btn-${variant} me-8 text-white ${className}`}>
      {label}
    </button>
  );
}

export default CustomButton;
