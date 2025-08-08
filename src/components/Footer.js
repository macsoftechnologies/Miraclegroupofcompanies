import "./Footer.css"; // optional, if you want to add styles
import React, { useState, useEffect } from "react";

const Footer = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Footer Start */}
      <div className="footer wow fadeIn" data-wow-delay="0.3s">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-4">
              <img src="images/miracleenglogo.gif" alt="" width="100%" />
            </div>
            <div className="col-md-4 address">
              <p>
                #1-39, Near Benny Church Madhura Nagar Kakinada Kakinada-
                533004, KKD DIST, A.P
              </p>
              <p>Gmail : miracleengineeringindia@gmail.com</p>
              <p>Contact : +91 7702385535</p>
            </div>
            <div className="col-md-4 links">
              <ul>
                <li>Home</li>
                <li>Miracle Engineering</li>
                <li>Foundation</li>
                <li>About Us</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container copyright">
          <div className="row">
            <div className="col-md-6">
              <p>
                &copy; <a href="#">Miracle Engineering </a>, All Right Reserved.
              </p>
            </div>
            <div className="col-md-6">
              <p>
                Designed By{" "}
                <a href="https://macsof.com/">Macsof Technologies</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}
      <div
        className={`back-to-top ${showTopBtn ? "show" : ""}`}
        onClick={scrollToTop}
      >
        <i className="fa fa-chevron-up"></i>
      </div>
    </>
  );
};

export default Footer;
