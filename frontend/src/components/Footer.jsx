import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="banner">
          <div className="left">BISTRO</div>
          <div className="right">
            <p>📍 Gourmet Plaza, Downtown District</p>
            <p>⏰ Open: 5:00 PM - 11:30 PM | Closed Mondays</p>
          </div>
        </div>
        <div className="banner">
          <div className="left">
            <p>© 2024 BISTRO. All Rights Reserved.</p>
            <p>Crafted with passion for food lovers.</p>
          </div>
          <div className="right">
            <p>📞 +1 (555) 123-4567</p>
            <p>✉️ reservations@bistro.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;