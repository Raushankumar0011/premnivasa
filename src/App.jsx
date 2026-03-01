import "./App.css";

export default function App() {
  return (
    <div className="container">
      <nav className="nav">
        <h1 className="logo">PremNivasa</h1>
        <a className="cta" href="#coming">Coming Soon</a>
      </nav>

      <section className="hero">
        <h2>Luxury Stays, Crafted with Love ❤️</h2>
        <p>
          PremNivasa is an Airbnb-style luxury stay & tour booking platform.
          We’re building something premium for your next perfect stay.
        </p>
        <p className="owner">
          Built by <strong>Raushan Kumar</strong>
        </p>
        <p className="wait">
          I am working on this project. Please wait for a few days for the final release 🚀
        </p>

        <div className="actions">
          <button>Explore (Coming Soon)</button>
          <button className="outline">Host with Us (Coming Soon)</button>
        </div>
      </section>

      <section id="coming" className="cards">
        <div className="card">
          <h3>Luxury Hotels</h3>
          <p>Premium curated stays with world-class comfort.</p>
        </div>
        <div className="card">
          <h3>Exclusive Tours</h3>
          <p>Hand-picked tours for unforgettable experiences.</p>
        </div>
        <div className="card">
          <h3>Smart Booking</h3>
          <p>Fast, simple and secure bookings.</p>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} PremNivasa — All rights reserved
      </footer>
    </div>
  );
}