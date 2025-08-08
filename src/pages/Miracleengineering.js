import React from "react";
import './Miracleengineering.css';

function Miracleengineering() {
  return (
    <div>
      <div className="wrapper">
        {/* Page Header Start */}
        <div className="page-header">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h2>Miracle Engineering</h2>
              </div>
              <div className="col-12">
                <a href="index.html">Home</a>
                <a href="">Miracle Engineering</a>
              </div>
            </div>
          </div>
        </div>
        {/* Page Header End */}

        {/* Custom Section with Top Image and Description */}
        <section className="custom-section">
          <div className="custom-section-bg"></div>
          <div className="custom-section-content">
            {/* Top Image */}
            <div className="top-image">
              <img
                src="images/Foundations-Building-01.jpg"
                alt="Engineer"
              />
            </div>

            {/* Text Block */}
            <div className="text-block">
              <h1>Building Strong Foundations</h1>
              <p>Miracacle Engineering Services</p>
            </div>

            {/* Image Repeater (3 logos) */}
            {/* <div className="image-repeater">
              {[
                "9fe9d3dd0c75483790ae8a3c4437afed",
                "c46ef560f12447d3b4a21297d7a0a6e4",
                "8e32cbef833643198ae204e635b0f3e1",
              ].map((id, index) => (
                <div className="repeat-item" key={index}>
                  <img
                    src={`https://static.wixstatic.com/media/0b42f6_${id}~mv2.jpg`}
                    alt={`Image ${index + 1}`}
                  />
                </div>
              ))}
            </div> */}

            <div class="image-repeater">
                    <div class="repeat-item">
                        <img src="images/Foundations-Building-02.jpg" alt="Image 1" />
                    </div>
                    <div class="repeat-item">
                        <img src="images/Foundations-Building-03.jpg" alt="Image 2" />
                    </div>
                    <div class="repeat-item">
                        <img src="images/Foundations-Building-04.jpg" alt="Image 3" />
                    </div>
            </div>

          </div>
        </section>

        {/* Capabilities Section */}
        <div className="container sec2">
          <img src="images/mrs1.avif" alt="" />
          <div className="row sec2-row">
            <div className="col-md-6">
              <h1>Capabilites</h1>
            </div>
            <div className="col-md-6">
              <p className="capabilite-one">
                Miracle Engineering is capable of offering wide range of Technical & Logistic Services to both On Shore & Off Shore - Shipping, Oil Exploration Industries and their Service Providers and Allied Industries. Our Capabilities include following areas a) RT Quality fabrication of Structures/units by SMAW b) RT quality pipe line upto 36 “ dia and 40 mm thick pipeline fabrication by TIG/SMAW c) General Fabrication by SMAW from 2mm to 60 mm thick d) Hydro test of units upto 350 bar e) Vacuum test of units f) General Fabrication g) General Engineering works including machining jobs In particular our capabilities are enumerated below...
              </p>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section className="services-section">
          <div className="services-wrapper">
            <h2 className="section-title">Services We Provide</h2>
            <div className="service-items">
              {/* Service Card - Skilled Manpower */}
              <div className="service-card">
                <div className="icon">
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="20 44 160.069 111.792"
                    width="60"
                    height="60"
                    fill="#F2EAE7"
                    >
                    <path d="M20 79.57v-.001h.004L100.034 44l80.031 35.569h.004v76.223H20V79.571Z" />
                    </svg>
                 </div>
                <h3 className="service-title">Skilled Manpower</h3>
                <p className="service-description">
                  Briefly describe the types of services...
                </p>
              </div>

              {/* Service Card - Supply */}
              <div className="service-card">
                <div className="icon">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="21 49 158.003 102.828"
                width="60"
                height="60"
                fill="#F2EAE7"
                >
                <path d="M21 74.88 73.668 49v102.828H21V74.879Zm52.668 0L126.336 49v102.828H73.668V74.879ZM179.003 49l-52.667 25.88v76.948h52.667V49Z" />
                </svg>
                </div>
                <h3 className="service-title">Supply</h3>
                <p className="service-description">
                  Mobile generators, Cranes, Compressors, etc.
                </p>
              </div>

              {/* Service Card - Testing */}
              <div className="service-card">
                <div className="icon">  
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="20 51 159.923 99"
                width="60"
                height="60"
                fill="#F2EAE7"
                >
                <path d="M179.923 51H20v99h46.72v-12.41c0-17.654 13.677-31.966 30.547-31.966h5.391c16.871 0 30.547 14.312 30.547 31.966V150h46.718V51Z" />
                </svg>
                </div>
                <h3 className="service-title">Testing</h3>
                <p className="service-description">
                  Load testing, Vacuum testing of systems, etc.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fabrication & Oil Industry Info Section */}
        <section>
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-4">
                <img src="images/fbr1.avif" alt="" style={{ width: "100%" }} />
                <img src="images/fbr2.avif" alt="" style={{ width: "100%" }} />
              </div>

              <div className="right-column">
                <div className="text-block">
                  <h3>FABRICATION.</h3>
                  <p className="capabilite-one mr-10">
                    Oil Storage Tanks, Pipelines, Barges, Ship building, Rigs & Platforms
                    Construction of small crafts, barges, pontoons, mud tanks, storage tanks,
                    caisson gates Repairs/Renewal to Steel Structures Deck Machinery Piping
                    fabrication and installation Comprehensive Maintenance
                  </p>
                </div>
                <div className="text-block">
                  <h3>OIL INDUSTRY</h3>
                  <p className="capabilite-one mr-10">
                    Structural Fabrication Works including Afloat Fabrication Works
                    Afloat structures like Caisson gates, pontoons etc., X-ray Quality
                    welding works for Oil Pipes and Hydraulic Systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">
          <div className="container">
            <div className="row align-items-center">
              {/* Contact Form */}
              <div className="col-md-6 contact-form-mr">
                <h2 className="contact-heading">Contact us</h2>
                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="firstName" className="form-label">
                        First name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        placeholder="First name"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="lastName" className="form-label">
                        Last name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        placeholder="Last name"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="email" className="form-label">
                        Email *
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        placeholder="Email"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="phone" className="form-label">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        placeholder="Phone"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">
                      Message *
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      rows="4"
                      placeholder="Message"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary px-5">
                    Submit
                  </button>
                </form>
              </div>

              {/* Contact Image */}
              <div className="col-md-6">
                <div className="image-wrapper">
                  <img
                    src="images/cranes.avif"
                    alt="Contact Image"
                    className="img-fluid w-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Width Image Section */}
        <section className="full-image-section">
          <div className="image-container">
            <img
              src="images/service.avif"
              alt="Background"
              className="background-img"
            />
            <div className="overlay-container">
              <img
                src="images/Clints_edited.avif"
                alt="Overlay"
                className="overlay-img"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Miracleengineering;
