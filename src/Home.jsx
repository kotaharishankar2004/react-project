import React, { useEffect } from 'react';
import './Home.css';

function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleCardClick = (event) => {
    const card = event.currentTarget;
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);
  };

  const dishes = [
    {
      title: "VegItems",
      description: "Handcrafted pasta with fresh herbs, premium ingredients, and our secret sauce that has been perfected over generations.",
      emoji: "🥦"
    },
    {
      title: "NonVegItems",
      description: "Fresh Atlantic salmon grilled to perfection, served with seasonal vegetables and our chef's special glaze.",
      emoji: "🍗"
    },
    {
      title: "MilkItems",
      description: "Wood-fired pizza with authentic Italian ingredients, fresh mozzarella, and a crispy thin crust.",
      emoji: "🥛"
    }
  ];

  const contactInfo = [
    {
      icon: "📍",
      title: "Location",
      content: "123 Gourmet Street\nFood District, City 12345"
    },
    {
      icon: "📞",
      title: "Phone",
      content: "(555) 123-4567\nAvailable 24/7"
    },
    {
      icon: "🕒",
      title: "Hours",
      content: "Mon-Thu: 11AM-10PM\nFri-Sun: 11AM-11PM"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" id="home">
        {/* Background Video */}
        <video
          className="hero-video"
          src="Images/video1.mp4" // Put your video file in public folder
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Content */}
        <div className="hero-content">
          <h1>🌶️ Spicy Hub</h1>
          <p>Experience the finest flavors crafted with passion and served with love</p>
          <button
            onClick={() => scrollToSection('menu')}
            className="cta-button"
          >
            Explore Menu
          </button>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured" id="menu">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Featured Dishes</h2>
          <div className="dishes-grid">
            {dishes.map((dish, index) => (
              <div
                key={index}
                className="dish-card animate-on-scroll"
                onClick={handleCardClick}
              >
                <div className="dish-image">
                  <span className="dish-emoji">{dish.emoji}</span>
                </div>
                <div className="dish-content">
                  <h3 className="dish-title">{dish.title}</h3>
                  <p className="dish-description">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text animate-on-scroll">
              <h3>Our Story</h3>
              <p>
                For over two decades, we've been passionate about creating extraordinary culinary experiences. Our team of expert chefs combines traditional techniques with modern innovation to bring you dishes that celebrate flavor, quality, and creativity.
              </p>
              <p>
                Every ingredient is carefully selected, every dish is crafted with love, and every meal is an invitation to discover something new. We believe that great food brings people together and creates lasting memories.
              </p>
            </div>
            <div className="about-image animate-on-scroll">
              <span className="about-emoji">👨‍🍳</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-content">
            <h2 className="animate-on-scroll">Visit Us Today</h2>
            <p className="animate-on-scroll">
              Ready to embark on a culinary journey? We'd love to welcome you to our restaurant.
            </p>

            <div className="contact-info">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-item animate-on-scroll">
                  <div className="contact-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Spicy Hub. All rights reserved. Made with ❤️ for food lovers.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
