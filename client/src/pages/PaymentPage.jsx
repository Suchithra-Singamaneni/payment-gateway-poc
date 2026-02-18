import { useState } from "react";
import PaymentButton from "../components/PaymentButton";
import PaymentModal from "../components/PaymentModal";
import CashfreePayment from "../components/CashfreePayment";

export default function PaymentPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h1>Payment Gateway POC</h1>

      <PaymentButton onPay={() => setOpen(true)} />
      <br /><br />
      <CashfreePayment />
      {open && (
        <PaymentModal
          onSuccess={() => (window.location.href = "/success")}
          onFailure={() => (window.location.href = "/failure")}
        />
      )}
    </div>
  );
}
