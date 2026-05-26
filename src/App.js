{
  "name": "restaurant-landing-page",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "axios": "^1.6.0",
    "react-router-dom": "^6.18.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": ["react-app"]
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
  }
}
import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import RestaurantInfo from './components/RestaurantInfo';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [restaurantData, setRestaurantData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantData();
  }, []);

  const fetchRestaurantData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/restaurant');
      const data = await response.json();
      setRestaurantData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurant data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <Header />
      <Hero />
      {restaurantData && (
        <>
          <RestaurantInfo data={restaurantData} />
          <Menu data={restaurantData.famous_dishes} />
          <Reviews data={restaurantData.review} />
        </>
      )}
      <Contact />
      <Footer />
    </div>
  );
}
export default App;
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.App {
  min-height: 100vh;
  background-color: #f9f9f9;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 24px;
  color: #d4af37;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-title {
  text-align: center;
  font-size: 36px;
  margin-bottom: 40px;
  color: #222;
  position: relative;
  padding-bottom: 20px;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background-color: #d4af37;
}

.btn {
  padding: 12px 30px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

.btn-primary {
  background-color: #d4af37;
  color: #fff;
}

.btn-primary:hover {
  background-color: #b8961f;
  transform: translateY(-2px);
}

.btn-secondary {
  background-color: #222;
  color: #fff;
}

.btn-secondary:hover {
  background-color: #d4af37;
  color: #222;
}
import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Abitha Biryani</h1>
          <p className="tagline">Authentic Indian Cuisine</p>
        </div>
        
        <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        <button 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;
.header {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo h1 {
  font-size: 28px;
  color: #d4af37;
  margin: 0;
}

.logo .tagline {
  font-size: 12px;
  color: #aaa;
  margin: 5px 0 0 0;
  font-style: italic;
}

.navbar {
  display: flex;
  gap: 30px;
  align-items: center;
}

.navbar a {
  color: white;
  text-decoration: none;
  font-size: 16px;
  transition: color 0.3s ease;
  position: relative;
}

.navbar a:hover {
  color: #d4af37;
}

.navbar a::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #d4af37;
  transition: width 0.3s ease;
}

.navbar a:hover::after {
  width: 100%;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: #d4af37;
  font-size: 24px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .navbar {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #1a1a1a;
    padding: 20px;
    gap: 15px;
  }

  .navbar.active {
    display: flex;
  }

  .menu-toggle {
    display: block;
  }
}
import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h2>Welcome to Abitha Biryani</h2>
        <p>Experience the authentic taste of traditional Indian biryani</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Order Now</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="placeholder-image">🍛</div>
      </div>
    </section>
  );
}

export default Hero;
.hero {
  background: linear-gradient(135deg, #d4af37 0%, #b8961f 100%);
  color: white;
  padding: 100px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  border-radius: 10px;
  margin-top: 20px;
}

.hero-content {
  flex: 1;
}

.hero h2 {
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: 700;
}

.hero p {
  font-size: 18px;
  margin-bottom: 30px;
  opacity: 0.95;
}

.hero-buttons {
  display: flex;
  gap: 15px;
}

.hero-image {
  flex: 1;
  text-align: center;
}

.placeholder-image {
  font-size: 120px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    padding: 60px 20px;
    text-align: center;
  }

  .hero h2 {
    font-size: 36px;
  }

  .hero-buttons {
    justify-content: center;
    flex-wrap: wrap;
  }

  .placeholder-image {
    font-size: 80px;
  }
}
import React from 'react';
import './RestaurantInfo.css';

function RestaurantInfo({ data }) {
  return (
    <section className="restaurant-info" id="about">
      <div className="container">
        <h2 className="section-title">About Abitha Biryani</h2>
        
        <div className="info-grid">
          <div className="info-card">
            <h3> Location</h3>
            <p>{data.location || 'Ukkadam, Coimbatore'}</p>
            <a href={data.map_url} target="_blank" rel="noopener noreferrer" className="map-link">
              View on Maps
            </a>
          </div>

          <div className="info-card highlight">
            <h3> Review</h3>
            <p>{data.review}</p>
          </div>

          <div className="info-card">
            <h3> Highlights</h3>
            <ul>
              <li>Late-night Dining</li>
              <li>Reasonable Prices</li>
              <li>Authentic Flavors</li>
              <li>Quality Service</li>
            </ul>
          </div>
        </div>

        <div className="restaurant-image">
          <img src="https://via.placeholder.com/500x400" alt="Abitha Biryani Restaurant" />
        </div>
      </div>
    </section>
  );
}

export default RestaurantInfo;
.restaurant-info {
  padding: 80px 20px;
  background-color: white;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.info-card {
  background: #f5f5f5;
  padding: 30px;
  border-radius: 8px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-left: 4px solid #ddd;
}

.info-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.info-card.highlight {
  background: linear-gradient(135deg, #d4af37 0%, #b8961f 100%);
  color: white;
  border-left-color: #d4af37;
}

.info-card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #222;
}

.info-card.highlight h3 {
  color: white;
}

.info-card p {
  color: #666;
  line-height: 1.8;
}

.info-card.highlight p {
  color: white;
}

.info-card ul {
  list-style: none;
  padding: 0;
}

.info-card li {
  padding: 8px 0;
  color: #666;
  border-bottom: 1px solid #ddd;
}

.info-card li:last-child {
  border-bottom: none;
}

.map-link {
  display: inline-block;
  margin-top: 15px;
  color: #d4af37;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.map-link:hover {
  color: #b8961f;
}

.restaurant-image {
  text-align: center;
}

.restaurant-image img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .restaurant-info {
    padding: 50px 20px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
import React, { useState } from 'react';
import './Menu.css';

function Menu({ data }) {
  const [selectedDish, setSelectedDish] = useState(null);

  const dishes = data || [
    'Mutton Chukka',
    'Mutton Biryani',
    'Pepper grilled Chicken/mutton',
    'Beef Chukka',
    'Nool Parotta Madurai Jigarthanda'
  ];

  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2 className="section-title">Famous Dishes</h2>
        
        <div className="menu-grid">
          {dishes.map((dish, index) => (
            <div 
              key={index} 
              className="menu-item"
              onClick={() => setSelectedDish(selectedDish === index ? null : index)}
            >
              <div className="menu-item-header">
                <h3>{dish}</h3>
                <span className="menu-icon">🍽️</span>
              </div>
              {selectedDish === index && (
                <div className="menu-item-details">
                  <p>One of our signature dishes, prepared with traditional Indian spices and authentic cooking methods.</p>
                  <div className="price">₹250 - ₹450</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
.menu {
  padding: 80px 20px;
  background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

.menu-item {
  background: white;
  padding: 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.menu-item:hover {
  border-color: #d4af37;
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.2);
  transform: translateY(-5px);
}

.menu-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.menu-item-header h3 {
  font-size: 18px;
  color: #222;
  margin: 0;
  flex: 1;
}

.menu-icon {
  font-size: 24px;
  margin-left: 10px;
}

.menu-item-details {
  border-top: 2px solid #eee;
  padding-top: 15px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-item-details p {
  color: #666;
  font-size: 14px;
  margin-bottom: 12px;
  line-height: 1.6;
}

.price {
  color: #d4af37;
  font-weight: 700;
  font-size: 16px;
}

@media (max-width: 768px) {
  .menu {
    padding: 50px 20px;
  }

  .menu-grid {
    grid-template-columns: 1fr;
  }
}
import React from 'react';
import './Reviews.css';

function Reviews({ data }) {
  const reviews = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Flavorful biryani with excellent side dishes. The beef chukka and mutton dishes are outstanding!'
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Late-night dining at its best! Reasonable prices and authentic flavors. Highly recommended!'
    },
    {
      name: 'Vikram Singh',
      rating: 4.5,
      text: 'Great quality food with friendly service. The portion sizes are generous and worth the price.'
    },
    {
      name: 'Anjali Patel',
      rating: 5,
      text: 'Best biryani in Coimbatore! The crispy parotta and beef chukka are absolutely delicious.'
    }
  ];

  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2 className="section-title">Customer Reviews</h2>
        
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <h4>{review.name}</h4>
                <div className="rating">
                  {.repeat(Math.floor(review.rating))}
                  {review.rating % 1 !== 0 && '½'}
                </div>
              </div>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>

        {data && (
          <div className="featured-review">
            <h3>Featured Review</h3>
            <p className="featured-text">{data}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Reviews;
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message. Please try again.');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-item">
              <h4> Address</h4>
              <p>Ukkadam, Coimbatore</p>
            </div>
            <div className="info-item">
              <h4> Phone</h4>
              <p>+91 XXXX XXXXX</p>
            </div>
            <div className="info-item">
              <h4> Hours</h4>
              <p>Open for Late-night Dining</p>
              <p>Call for timings</p>
            </div>
            <div className="info-item">
              <h4> Payment</h4>
              <p>Cash & Online Available</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
.contact {
  padding: 80px 20px;
  background: linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%);
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

.contact-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.info-item {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.info-item h4 {
  color: #d4af37;
  font-size: 16px;
  margin-bottom: 10px;
}

.info-item p {
  color: #666;
  margin: 5px 0;
}

.contact-form {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #222;
  font-weight: 600;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
}

.contact-form .btn {
  width: 100%;
}

@media (max-width: 1024px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}

@media (max-width: 768px) {
  .contact {
    padding: 50px 20px;
  }

  .contact-wrapper {
    grid-template-columns: 1fr;
  }

  .contact-info {
    grid-template-columns: 1fr;
  }

  .contact-form {
    padding: 25px;
  }
}
import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Abitha Biryani</h4>
            <p>Serving authentic Indian cuisine with traditional flavors and exceptional service.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">i</a>
              <a href="#" className="social-icon">t</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Abitha Biryani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
.footer {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  padding: 60px 20px 30px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.footer-section h4 {
  color: #d4af37;
  font-size: 18px;
  margin-bottom: 15px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-section p {
  color: #aaa;
  line-height: 1.8;
  font-size: 14px;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section li {
  margin-bottom: 10px;
}

.footer-section a {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 14px;
}

.footer-section a:hover {
  color: #d4af37;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #d4af37;
  color: #1a1a1a;
  border-radius: 50%;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
}

.social-icon:hover {
  background-color: #b8961f;
  transform: translateY(-3px);
}

.newsletter-form {
  display: flex;
  gap: 10px;
}

.newsletter-form input {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 5px;
  font-size: 14px;
}

.newsletter-form button {
  padding: 10px 20px;
  background-color: #d4af37;
  color: #1a1a1a;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.newsletter-form button:hover {
  background-color: #b8961f;
}

.footer-bottom {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid #444;
  color: #aaa;
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer {
    padding: 40px 20px 20px;
  }

  .footer-content {
    gap: 30px;
  }

  .newsletter-form {
    flex-direction: column;
  }
}
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#d4af37" />
    <meta name="description" content="Abitha Biryani - Authentic Indian Cuisine in Coimbatore" />
    <title>Abitha Biryani - Authentic Indian Restaurant</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
