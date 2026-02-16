import React, { useState, useEffect } from "react";
import { data } from "../restApi.json";
import { Link } from "react-scroll";
import { useNavigate, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when menu open
  useEffect(() => {
    if (show) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => document.body.classList.remove("menu-open");
  }, [show]);

  const handleNavClick = (element) => {
    setShow(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(element.link);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      // If already on home page, just scroll to the section
      const section = document.getElementById(element.link);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleMenuClick = () => {
    setShow(false);
    navigate("/menu");
  };

  return (
    <>
      {show && (
        <div
          className="nav-backdrop"
          onClick={() => setShow(false)}
        />
      )}

      <nav className={scrolled ? "scrolled" : ""}>
        <div className="logo">BISTRO</div>

        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => (
              <Link
                key={element.id}
                to={element.link}
                smooth={true}
                duration={500}
                onClick={() => handleNavClick(element)}
              >
                {element.title}
              </Link>
            ))}
          </div>

          <button className="menuBtn" onClick={handleMenuClick}>
            Our Menu
          </button>
        </div>

        <button
          className="hamburger"
          onClick={() => setShow(!show)}
        >
          <GiHamburgerMenu />
        </button>
      </nav>
    </>
  );
};

export default Navbar;
