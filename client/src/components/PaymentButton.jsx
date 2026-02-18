export default function PaymentButton({ onPay }) {
  return (
    <button onClick={onPay}>
      Pay ₹500
    </button>
  );
}
