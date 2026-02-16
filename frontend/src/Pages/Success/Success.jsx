import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Success = () => {
  const [countdown, setCountdown] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = setInterval(() => {
      setCountdown((preCount) => {
        if (preCount === 1) {
          clearInterval(timeoutId);
          navigate("/");
        }
        return preCount - 1;
      });
    }, 1000);
    return () => clearInterval(timeoutId);
  }, [navigate]);

  return (
    <section className="success">
      <div className="container">
        <img src="/sandwich.png" alt="Reservation Confirmed" />
        <h1>Reservation Confirmed!</h1>
        <p>Thank you for choosing BISTRO. Your table has been reserved. Redirecting to home in {countdown} seconds...</p>
        <Link to="/">
          Return to Home
        </Link>
      </div>
    </section>
  );
};

export default Success;