// src/components/Home.jsx
import React from 'react';
import './Home.css'; // Optional for styling

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Little Lemon</h1><br />
          <h3>Chicago</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius hic at, dolorem porro iste tempora deleniti incidunt maxime officiis vero omnis veritatis odit in quisquam!</p>
          <button>Book a Table</button>
        </div>
        <img src="assets/lit2.webp" alt="Delicious food" className="hero-image" />
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <h2>This Week’s Specials</h2>
        <div className="highlight-cards">
          <div className="card">
            <img src="/greek-salad.jpg" alt="Greek Salad" />
            <h3>Greek Salad</h3>
            <p>Crispy lettuce, olives, feta cheese, and house dressing.</p>
          </div>
          <div className="card">
            <img src="/bruschetta.jpg" alt="Bruschetta" />
            <h3>Bruschetta</h3>
            <p>Fresh tomatoes, garlic, and basil on toasted bread.</p>
          </div>
          <div className="card">
            <img src="/lemon-dessert.jpg" alt="Lemon Dessert" />
            <h3>Lemon Dessert</h3>
            <p>Our signature lemon cake with a tangy twist.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial">
            <p>"Best restaurant in town! The flavors are amazing."</p>
            <span>- Sarah</span>
          </div>
          <div className="testimonial">
            <p>"Excellent service and cozy ambiance. Highly recommend!"</p>
            <span>- Ali</span>
          </div>
          <div className="testimonial">
            <p>"I love their lemon dessert. It's my favorite treat!"</p>
            <span>- Fatima</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Little Lemon</h2>
        <p>
          Little Lemon is a family-owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist. Our mission is to provide fresh, flavorful,
          and affordable meals to our community.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
