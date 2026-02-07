import React, { useState } from "react";

export default function PaymentModal({ bookingData, onClose, onSuccess }) {
  const [method, setMethod] = useState('card');
  const total = bookingData.room.price * bookingData.guests || bookingData.room.price;

  const handlePayment = () => {
    setTimeout(() => {
      alert(`✅ Payment successful! ${bookingData.name} booked ${bookingData.room.name} for ₹${total}`);
      onSuccess();
      onClose();
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content payment-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Secure Payment</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="payment-summary">
          <h3>Booking Summary</h3>
          <div className="summary-item">
            <span>{bookingData.room.name}</span>
            <span>₹{bookingData.room.price}</span>
          </div>
          <div className="summary-total">
            Total: <strong>₹{total}</strong>
          </div>
        </div>

        <div className="payment-methods">
          <div className="method-option">
            <input type="radio" id="card" name="method" value="card" checked={method === 'card'} onChange={(e) => setMethod(e.target.value)} />
            <label htmlFor="card">
              <span className="card-icons">💳 🏦</span>
              Credit/Debit Card
            </label>
          </div>
          <div className="method-option">
            <input type="radio" id="upi" name="method" value="upi" checked={method === 'upi'} onChange={(e) => setMethod(e.target.value)} />
            <label htmlFor="upi">
              <span className="card-icons">📱 UPI</span>
              PhonePe/GPay
            </label>
          </div>
          <div className="method-option">
            <input type="radio" id="wallet" name="method" value="wallet" checked={method === 'wallet'} onChange={(e) => setMethod(e.target.value)} />
            <label htmlFor="wallet">
              <span className="card-icons">💰</span>
              Wallet
            </label>
          </div>
        </div>

        <button className="btn-primary full-width pay-btn" onClick={handlePayment}>
          Pay Now ₹{total}
        </button>
      </div>
    </div>
  );
}
