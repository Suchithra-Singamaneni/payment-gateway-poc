export default function PaymentModal({ onSuccess, onFailure }) {
  return (
    <div style={{ border: "1px solid black", padding: 20 }}>
      <h3>Mock Payment Gateway</h3>

      <button onClick={onSuccess}>
        Simulate Success
      </button>

      <button onClick={onFailure}>
        Simulate Failure
      </button>
    </div>
  );
}
