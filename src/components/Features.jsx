export default function Features() {
  const features = [
    { icon: '🏊', title: 'Infinity Pool', desc: 'Relax in our rooftop infinity pool' },
    { icon: '🍽️', title: 'Fine Dining', desc: 'Michelin-starred restaurant onsite' },
    { icon: '💆', title: 'Spa & Wellness', desc: 'World-class spa treatments' },
    { icon: '🚗', title: 'Valet Parking', desc: '24/7 luxury car service' },
    { icon: '📶', title: 'Free WiFi', desc: 'High-speed internet everywhere' },
    { icon: '🛎️', title: '24/7 Concierge', desc: 'Personal butler service available' }
  ];

  return (
    <section id="features" className="section">
      <div className="container">
        <h2 className="section-title">World-Class Amenities</h2>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
