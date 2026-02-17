import React, { useState } from "react";

function PaymentSystem() {
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handlePayment = () => {
    if (!name || !card || !amount) {
      setMessage("❌ Please fill in all fields.");
      return;
    }

    if (card.length !== 16 || !/^\d+$/.test(card)) {
      setMessage("❌ Invalid card number. Must be 16 digits.");
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setMessage("❌ Invalid amount.");
      return;
    }

    // Simulated success
    setMessage(
      `✅ Payment of $${parsedAmount.toFixed(2)} by ${name} successful!`,
    );
  };

  return (
    <div
      style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}
    >
      <h2>Payment System</h2>
      <div style={{ marginBottom: "10px" }}>
        <label>Name:</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Card Number:</label>
        <br />
        <input
          type="text"
          value={card}
          onChange={(e) => setCard(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
          maxLength={16}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Amount:</label>
        <br />
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <button onClick={handlePayment} style={{ padding: "10px 20px" }}>
        Pay
      </button>
      {message && (
        <p style={{ marginTop: "15px", fontWeight: "bold" }}>{message}</p>
      )}
    </div>
  );
}

export default PaymentSystem;
