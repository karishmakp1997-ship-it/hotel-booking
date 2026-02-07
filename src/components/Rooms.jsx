import React, { useState } from "react";
import GuestDetailsModal from './GuestDetailsModal';  
import PaymentModal from './PaymentModal'; 


export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showGuestModal, setShowGuestModal] = useState(false);

  const rooms = [
    { 
      id: 1, name: "Presidential Suite", price: 25000, size: "1200 sq.ft", beds: "1 King", 
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400" 
    },
    { 
      id: 2, name: "Deluxe Suite", price: 15000, size: "800 sq.ft", beds: "1 King", 
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400" 
    },
    { 
      id: 3, name: "Premium Room", price: 8500, size: "450 sq.ft", beds: "Queen", 
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400" 
    }
  ];

  const openGuestModal = (room) => {
    setSelectedRoom(room);
    setShowGuestModal(true);
  };

  return (
    <>
      <section id="rooms" className="section rooms-section">
        <div className="container">
          <h2 className="section-title">Our Signature Rooms</h2>
          <div className="rooms-grid">
            {rooms.map((room) => (
              <div key={room.id} className="room-card">
                <img src={room.img} alt={room.name} />
                <div className="room-info">
                  <h3>{room.name}</h3>
                  <div className="room-details">
                    <span>{room.size}</span>
                    <span>{room.beds}</span>
                  </div>
                  <div className="room-price">₹{room.price}/night</div>
                  <button className="room-btn" onClick={() => openGuestModal(room)}>
                    Book Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Details Modal */}
      {showGuestModal && (
        <GuestDetailsModal 
          room={selectedRoom} 
          onClose={() => setShowGuestModal(false)}
          onPayment={() => {
            setShowGuestModal(false);
            // Payment modal will open from App level
            window.location.href = '#payment';
          }}
        />
      )}
    </>
  );
}
