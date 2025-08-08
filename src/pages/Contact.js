import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div>
      <div className="wrapper">
        {/* Page Header Start */}
        <div className="page-header">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h2>Contact Us</h2>
              </div>
              <div className="col-12">
                <a href="index.html">Home</a>
                <a href="">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
        {/* Page Header End */}

        {/* Section 1: Logo and Name */}
        <div className="container text-center">
          <div className="logo">
            <img src="images/miracleenglogo.gif" alt="Miracle Engineering Logo" />
          </div>
          <div className="name-title">Dr. David Raju Chitturi</div>
          <div className="sub-title">
            Managing Director Miracle Engineering
            <br />
            Operations & Marketing Director MNRPF,
            <br />
            Founder Mircale Foundation
          </div>
        </div>

        {/* Section 2: Contact Form */}
        <div className="container">
          <div className="contact-title">Contact us</div>
          <form>
            <div className="form-row">
              <div className="form-group col-md-6">
                <label>First name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="First name"
                />
              </div>
              <div className="form-group col-md-6">
                <label>Last name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Last name"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-6">
                <label>
                  Email <span className="text-danger">*</span>
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />
              </div>
              <div className="form-group col-md-6">
                <label>Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="🌐 Phone"
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                Message <span className="text-danger">*</span>
              </label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Message"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-submit">
              Submit
            </button>
          </form>
        </div>

        {/* Section 3: Google Map */}
        <div className="container-fluid mt-5 px-0 map-sec">
          <iframe
            className="map-container"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086177160104!2d-122.39112608468132!3d37.774929779759575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e99e3cf1%3A0x2d9180b91a2a978b!2sWix%20Office!5e0!3m2!1sen!2sin!4v1626862211499!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            title="Google Map">
            </iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;
