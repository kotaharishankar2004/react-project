import React from "react";
import "./Aboutus.css";

const AboutUs = () => {
  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "15+", label: "Years of Excellence" },
    { number: "100+", label: "Signature Dishes" },
    { number: "50+", label: "Awards Won" },
  ];

  // ✅ Direct URL because images are in public/assets/team/
  const teamMembers = [
    {
      id: 1,
      image: "Images/shankar.jpg",
      name: "Shankar",
      role: "Executive Chef & Co-Founder",
      description:
        "With over 20 years of culinary expertise, Shankar brings authentic Indian flavors and innovative techniques to every dish, ensuring each meal is a masterpiece.",
    },
    {
      id: 2,
      image: "Images/mohini.jpg",
      name: "Mohini",
      role: "Restaurant Manager & Founder",
      description:
        "Mohini's passion for hospitality and attention to detail ensures every guest feels welcomed and experiences the warmth of Indian dining culture.",
    },
    {
      id: 3,
      image: "Images/shanmukha.jpg",
      name: "Shanmukha",
      role: "Executive Chef & Co-Founder",
      description:
        "A culinary graduate from Le Cordon Bleu, Shanmukha specializes in fusion cuisine, blending traditional techniques with modern presentation and flavors.",
    },
  ];

  const values = [
    {
      id: 1,
      icon: "🌱",
      title: "Fresh & Local",
      description:
        "We source the finest local ingredients, supporting our community farmers and ensuring the freshest flavors in every dish.",
    },
    {
      id: 2,
      icon: "❤️",
      title: "Made with Love",
      description:
        "Every recipe is crafted with passion and care, treating each meal as an opportunity to create memorable experiences for our guests.",
    },
    {
      id: 3,
      icon: "🏆",
      title: "Excellence",
      description:
        "We maintain the highest standards in food quality, service, and ambiance, constantly striving to exceed expectations.",
    },
    {
      id: 4,
      icon: "🤝",
      title: "Community",
      description:
        "We believe food brings people together. Our restaurant is a place where families, friends, and neighbors create lasting memories.",
    },
  ];

  return (
    <div className="about-us-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>About Very Spice Hub</h1>
        <p>
          Crafting exceptional culinary experiences with passion, tradition, and
          the finest ingredients since 2010
        </p>
      </div>

      {/* Our Story Section */}
      <div className="content-section">
        <h2 className="section-title">Our Story</h2>
        <div className="story-content">
          <p>
            What started as a small family dream in 2010 has grown into a beloved
            culinary destination. Founded by our passionate founders, Spice Hub
            began in a cozy kitchen with authentic family recipes passed down
            through generations and an unwavering commitment to quality.
          </p>
          <br />
          <p>
            Today, we continue to honor those traditions while embracing
            innovation, creating dishes that celebrate both heritage and
            creativity. Every plate tells a story, every ingredient is carefully
            selected, and every meal is prepared with love.
          </p>
        </div>

        {/* Stats */}
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Meet Our Team Section */}
      <div className="content-section">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-member">
              <div className="member-avatar">
                <img src={member.image} alt={member.name} height="100px"/>
              </div>
              <h3 className="member-name">{member.name}</h3>
              <p className="member-role">{member.role}</p>
              <p className="member-description">{member.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Values Section */}
      <div className="content-section">
        <h2 className="section-title">Our Values</h2>
        <div className="values-grid">
          {values.map((value) => (
            <div key={value.id} className="value-item">
              <div className="value-icon">{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
