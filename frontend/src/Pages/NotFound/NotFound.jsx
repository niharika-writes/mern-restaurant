import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="notFound">
      <div className="container">
        <img src="/notFound.svg" alt="Page Not Found" />
        <h1>Page Not Found</h1>
        <p>We couldn't find the page you're looking for. Let's get you back on track!</p>
        <Link to="/">
          Return to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
