import React, { useState } from "react";

export default function GuestDetailsModal({ room, onClose, onPayment }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', guests: 2, checkin: '', checkout: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form
    if (formData.name && formData.email && formData.phone) {
      onPayment(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Guest Details - {room.name}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-room-preview">
          <img src={room.img} alt={room.name} />
          <div>
            <h3>{room.name}</h3>
            <p>₹{room.price}/night</p>
          </div>
        </div>

        <form className="guest-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" name="name" 
                value={formData.name} 
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input 
                type="tel" name="phone" 
                value={formData.phone} 
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" name="email" 
              value={formData.email} 
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Check-in</label>
              <input type="date" name="checkin" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Check-out</label>
              <input type="date" name="checkout" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Guests</label>
            <select name="guests" value={formData.guests} onChange={handleChange}>
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </div>

          <button type="submit" className="btn-primary full-width">
            Proceed to Payment ₹{room.price * formData.guests || room.price}
          </button>
        </form>
      </div>
    </div>
  );
}
