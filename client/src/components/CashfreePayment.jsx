import React from "react";

export default function CashfreePayment() {

  const startPayment = () => {

    // Check if SDK loaded
    if (!window.Cashfree) {
      alert("Cashfree SDK not loaded");
      return;
    }

    // MOCK payment simulation (since no backend)
    const confirmPayment = window.confirm(
      "Simulate Cashfree Payment?\nPress OK for Success, Cancel for Failure"
    );

    if (confirmPayment) {
      alert("Payment Successful ✅");
      window.location.href = "/success";
    } else {
      alert("Payment Failed ❌");
      window.location.href = "/failure";
    }
  };

  return (
    <button onClick={startPayment}>
      Pay with Cashfree
    </button>
  );
}
