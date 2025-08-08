import { NavLink } from "react-router-dom";
import "./Header.css";
import React, { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".nav-bar");
      if (window.scrollY > 50) {
        // add sticky class when scroll > 50px
        navbar.classList.add("nav-sticky");
      } else {
        navbar.classList.remove("nav-sticky");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Top Bar Start */}
      <div className="top-bar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12">
              <div className="logo">
                <NavLink to="/">
                  <img src="images/miracleenglogo.gif" alt="Logo" />
                </NavLink>
              </div>
            </div>
            <div className="col-lg-8 col-md-7 d-none d-lg-block">
              <div className="row">
                <div className="col-8">
                  <div className="top-bar-item">
                    <div className="top-bar-icon">
                      <i className="flaticon-send-mail"></i>
                    </div>
                    <div className="top-bar-text">
                      <h3><b>Email</b></h3>
                      <p>
                        <a
                          className="mailto1"
                          href="mailto:miracleengineeringindia@gmail.com"
                        >
                          miracleengineeringindia@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="top-bar-item">
                    <div className="top-bar-icon">
                      <i className="flaticon-call"></i>
                    </div>
                    <div className="top-bar-text">
                      <h3><b>Phone</b></h3>
                      <p>
                        <a className="ph-no1" href="tel:+917702385535">
                          +91 7702385535
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Top Bar End */}

      {/* Nav Bar Start */}
      <div className="nav-bar">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-dark">
            <a href="/" className="navbar-brand">
              MENU
            </a>

            <button
              type="button"
              className="navbar-toggler"
              data-toggle="collapse"
              data-target="#navbarCollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse justify-content-between"
              id="navbarCollapse"
            >
              <ul className="navbar-nav mr-auto">
                <li
                  className={`nav-item ${
                    window.location.pathname === "/" ? "active" : ""
                  }`}
                >
                  <a className="nav-link nav-heads" href="/">
                    HOME
                  </a>
                </li>
                <li
                  className={`nav-item ${
                    window.location.pathname === "/about" ? "active" : ""
                  }`}
                >
                  <a className="nav-link nav-heads" href="/about">
                    ABOUT US
                  </a>
                </li>
                <li
                  className={`nav-item ${
                    window.location.pathname === "/foundation" ? "active" : ""
                  }`}
                >
                  <a className="nav-link nav-heads" href="/foundation">
                    FOUNDATION
                  </a>
                </li>
                <li
                  className={`nav-item ${
                    window.location.pathname === "/miracleengineering"
                      ? "active"
                      : ""
                  }`}
                >
                  <a className="nav-link nav-heads" href="/miracleengineering">
                    MIRACLE ENGINEERING
                  </a>
                </li>
                <li
                  className={`nav-item ${
                    window.location.pathname === "/contact" ? "active" : ""
                  }`}
                >
                  <a className="nav-link nav-heads" href="/contact">
                    CONTACT
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {/* Nav Bar End */}
    </>
  );
};

export default Header;
