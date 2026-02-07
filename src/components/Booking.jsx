import React, { useState } from "react";

export default function Booking() {
  const [formData, setFormData] = useState({
    checkin: '',
    checkout: '',
    guests: 1,
    roomType: 'deluxe'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking confirmed! Redirecting to payment...');
  };

  return (
    <section id="booking" className="section">
      <div className="container">
        <h2 className="section-title">Book Your Stay</h2>
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Check-in Date</label>
              <input 
                type="date" 
                name="checkin"
                value={formData.checkin}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Check-out Date</label>
              <input 
                type="date" 
                name="checkout"
                value={formData.checkout}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Guests</label>
              <select name="guests" value={formData.guests} onChange={handleChange}>
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4+ Guests</option>
              </select>
            </div>
            <div className="form-group">
              <label>Room Type</label>
              <select name="roomType" value={formData.roomType} onChange={handleChange}>
                <option value="deluxe">Deluxe Room</option>
                <option value="premium">Premium Room</option>
                <option value="suite">Deluxe Suite</option>
                <option value="presidential">Presidential Suite</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn-primary full-width">
            Check Availability
          </button>
        </form>
      </div>
    </section>
  );
}
