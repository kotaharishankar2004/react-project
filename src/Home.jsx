import React, { useEffect, useState } from 'react';
import './Home.css';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Link } from "react-router-dom"; // needed for categories links

function Home() {
  // Scroll animations
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('animated');
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // smooth scroll
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // ✅ Add \n wherever you want line breaks
  const contactInfo = [
    { icon: "📍", title: "Location", content: "Tekkali\n Srikakulam,  532201" },
    { icon: "📞", title: "Phone", content: "(+91) 6303431002\nAvailable 24/7" },
    { icon: "🕒", title: "Hours", content: "Mon-Thu: 11AM-10PM\nFri-Sun: 11AM-11PM" }
  ];

  // ✅ Second carousel (categories)
  const settings2 = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    cssEase: "linear",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  // ✅ Categories
  const categories = [
    { id: 1, name: "Veg", img: "/Images/veg.jpg", link: "/vegitems" },
    { id: 2, name: "Non-Veg", img: "/Images/nonveg.jpg", link: "/nonvegitems" },
    { id: 3, name: "Milkitems", img: "/Images/milk.jpg", link: "/milkitems" },
    { id: 4, name: "Chocolateitems", img: "/Images/chocolate.jpg", link: "/chocalateitems" },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" id="home">
        <video className="hero-video" src="Images/video1.mp4" autoPlay loop muted playsInline />
        <div className="hero-content">
          <h1> Spicy Hub 🌶️</h1>
          <p>Experience the finest flavors crafted with passion and served with love</p>
          {/* ✅ When clicked it scrolls to id="featured-dishes" */}
          <button onClick={() => scrollToSection('featured-dishes')} className="cta-button">
            Explore Menu
          </button>
        </div>
      </section>

      {/* ===== Featured Dishes Carousel Section with ID ===== */}
      <div className="carousel-container" id="featured-dishes">
        <h2 className="carousel-title">🍴 Featured Dishes</h2>
        <Slider {...settings2}>
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <Link to={cat.link}>
                <div className="category-box">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="category-image"
                  />
                  <h3>{cat.name}</h3>
                </div>
              </Link>
            </div>
          ))}
        </Slider>
      </div>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text animate-on-scroll">
              <h3>Our Story</h3>
              <p>For over two decades, we've been passionate about creating extraordinary culinary experiences.</p>
              <p>Every ingredient is carefully selected, every dish is crafted with love, and every meal is an invitation to discover something new.</p>
            </div>
            <div className="about-image animate-on-scroll"><span className="about-emoji">👨‍🍳</span></div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-content">
            <h2 className="animate-on-scroll">Visit Us Today</h2>
            <p className="animate-on-scroll">Ready to embark on a culinary journey? We'd love to welcome you.</p>
            <div className="contact-info">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-item animate-on-scroll">
                  <div className="contact-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  {/* ✅ This will render \n as line breaks thanks to CSS */}
                  <p style={{ whiteSpace: 'pre-line' }}>{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">&copy; 2025 Spicy Hub. All rights reserved. Made with ❤️ for food lovers.</div>
      </footer>
    </div>
  );
}

export default Home;
