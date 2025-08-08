import React from "react";
// import "./Home.css";
// import Header from "../components/Header";
// import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <div className="wrapper">
        <div className="container-fluid p-0">
                  {/* <!-- carousel start --> */}
        <div id="carousel" class="carousel slide" data-ride="carousel">
            <ol class="carousel-indicators">
                <li data-target="#carousel" data-slide-to="0" class="active"></li>
                <li data-target="#carousel" data-slide-to="1"></li>
                <li data-target="#carousel" data-slide-to="2"></li>
            </ol>
            <div class="carousel-inner">
                <div class="carousel-item active">
                    <img src="images/banner-01.png" class="carousel-img" alt="Carousel Image"/>


                </div>

                <div class="carousel-item">
                    <img src="images/banner-02.png" class="carousel-img" alt="Carousel Image"/>

                </div>

                <div class="carousel-item">
                    <img src="images/banner-03.png" class="carousel-img" alt="Carousel Image"/>

                </div>
            </div>

            <a class="carousel-control-prev" href="#carousel" role="button" data-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="sr-only">Previous</span>
            </a>
            <a class="carousel-control-next" href="#carousel" role="button" data-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="sr-only">Next</span>
            </a>
        </div>
        {/* <!-- carousel end --> */}
        </div>

        <section className="py-5" style={{ backgroundColor: "#dce8ff" }}>
          <div className="container">
            <div className="row align-items-center">
              {/* Image Column */}
              <div className="col-md-6 mb-4 mb-md-0">
                <img
                  src="images/David-sir-pic1.avif" // Replace with your image path
                  alt="Miracle Engineering"
                  className="img-fluid rounded"
                  style={{ borderRadius: "15px" }}
                />
                <h5 className="mt-4"><b>
                  [ Miracle Engineering]</b></h5>
              </div>

              {/* Text Column */}
              <div className="col-md-6">
                <h2 className="font-weight-bold mb-3">
                  Promise only what you can deliver. Then, deliver more than
              promised.
                </h2>
                {/* <p className="text-muted mb-1" style={{ color: "#000" }}><b>
                  [ Miracle Engineering]</b>
                </p> */}
                <p className="mech-eng">
                  Mechanical engineer with 18 years of experience across Singapore, Australia, Qatar, Abu Dhabi, and India, working with renowned companies like Sembawang Shipyard, SBM Offshore, Ras Gas, Qatar Petroleum, and Visakha Container Terminal. My expertise covers oil storage tanks, barges, shipbuilding and repairs, oil and gas projects, dockyard operations, and the design and development of warship machinery and naval technical systems.
                </p>
                <p className="mech-eng">
                  At the Andhra Pradesh Global Investors Summit, the state received 340 investment proposals worth Rs. 13 lakh crore, opening vast opportunities for industrial and infrastructure growth. With my global project experience and technical expertise, I can contribute to high-value engineering projects that meet international standards and support the state’s development vision.
                </p>
                <a
                  href="#"
                  className="btn btn-dark btn-lg px-4 py-2"
                  style={{ borderRadius: "50px" }}
                >
                  VIEW MORE
                </a>
              </div>
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "#fa854f", padding: "40px 0" }}>
          <div className="container text-one">
            <div className="row align-items-center">
              
              {/* Left Side - Image */}
              <div className="col-md-6 mb-3 mb-md-0">
                <img
                  src="images/Foundations-Building-01.jpg"
                  alt="David Sir"
                  className="img-fluid w-100"
                  style={{
                    objectFit: "cover",
                    height: "500px",
                    borderRadius: "10px"
                  }}
                />
              </div>

              {/* Right Side - Video */}
              <div className="col-md-6">
                <video
                  className="w-100"
                  muted
                  autoPlay
                  loop
                  playsInline
                  style={{
                    objectFit: "cover",
                    height: "500px",
                    borderRadius: "10px"
                  }}
                >
                  <source src="images/file.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "#bbbfc1", padding: "40px 0" }}>
          <div className="container text-one">
            <div className="row align-items-center">
              
              {/* Left Side - Image */}
              <div className="col-md-6 mb-3 mb-md-0">
                <video
                  className="w-100"
                  muted
                  autoPlay
                  loop
                  playsInline
                  style={{
                    objectFit: "cover",
                    height: "500px",
                    borderRadius: "10px"
                  }}
                >
                  <source src="images/file.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              
              </div>

              {/* Right Side - Video */}
              <div className="col-md-6">
                  <img
                  src="images/meachine.avif"
                  alt="David Sir"
                  className="img-fluid w-100"
                  style={{
                    objectFit: "cover",
                    height: "500px",
                    borderRadius: "10px"
                  }}
                />
              </div>

            </div>
          </div>
        </section>

        {/* First Row – Quote and Video */}
        {/* <div className="row first-row">
          <div className="col-md-6 promise">
            <h2>
              Promise only what you can deliver. Then, deliver more than
              promised.
            </h2>
            <p>Miracle Engineering</p>
            <img src="images/David-sir-pic1.avif" alt="David Sir" />
          </div>
          <div className="col-md-6 video-side">
            <video className="video" muted autoPlay loop playsInline>
              <source src="images/file.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div> */}

        {/* Second Row – Image and Video */}
        {/* <div className="row first-row">
          <div className="col-md-6 video-side ">
            <img
              className="meachine"
              src="images/meachine.avif"
              alt="Machine Image"
            />
          </div>
          <div className="col-md-6 video2-div video-side">
            <video className="video" muted autoPlay loop playsInline>
              <source src="images/video2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p className="video2-para">
              Miracle Engineering is capable of offering a wide range of
              Technical & Logistic Services to both Onshore & Offshore —
              Shipping, Oil Exploration Industries, their Service Providers, and
              Allied Industries.
            </p>
          </div>
        </div> */}

        {/* Capabilities Section */}
        <section className="capabilities-section">
          <div className="container-fluid capabilities-container">
            <div className="row">
              <div className="col-md-4">
                <div className="capabilities-box">
                  <h2>Our Capabilities</h2>
                  <p>
                    Miracle Engineering is capable of offering wide range of
                    Technical & Logistic Services to both On Shore & Off Shore -
                    Shipping, Oil Exploration Industries and their Service
                    Providers and Allied Industries.
                  </p>
                  <ul>
                    <li>RT Quality fabrication of Structures/units by SMAW</li>
                    <li>
                      RT quality pipe line upto 36" dia and 40 mm thick pipeline
                      fabrication by TIG/SMAW
                    </li>
                    <li>General Fabrication by SMAW from 2mm to 60 mm thick</li>
                    <li>Hydro test of units upto 350 bar</li>
                    <li>Vacuum test of units</li>
                    <li>General Fabrication</li>
                    <li>General Engineering works including machining jobs</li>
                  </ul>
                </div>
              </div>

              <div className="col-md-4"></div>

              <div className="col-md-4">
                <div className="capabilities-box">
                  <h2>Our Focus</h2>
                  <p>
                    Our focus is towards "Building customer satisfaction"
                    through:
                  </p>
                  <ul>
                    <li>Quality- Being economical in the long run.</li>
                    <li>Time Bound Delivery On Time Every Time</li>
                    <li>Providing Solutions to Customer's dilemma</li>
                    <li>
                      Emergent Value Added Services incorporating Latest
                      Technology
                    </li>
                    <li>Complying Safety Norms Both On & Offshore</li>
                    <li>Servicing 24x7</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <div className="feature wow fadeInUp" data-wow-delay="0.1s">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-lg-4 col-md-12">
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="flaticon-worker" />
                  </div>
                  <div className="feature-text">
                    <h3>Expert Worker</h3>
                    <p>Engineering the future with expert hands.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-12">
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="flaticon-building" />
                  </div>
                  <div className="feature-text">
                    <h3>Quality Work</h3>
                    <p>
                      Strength, durability, and excellence in every project.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-12">
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="flaticon-call" />
                  </div>
                  <div className="feature-text">
                    <h3>24/7 Support</h3>
                    <p>Because downtime isn’t an option.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clients Section */}
        <div className="our-clients">
          <h1 className="animated-text">OUR CLIENTS</h1>
          <p>We Believe Every Client Is a Valuable Long-Term Partner</p>
        </div>
        <div>
          <img
            src="images/Clints_edited.avif"
            alt="Clients"
            style={{ width: "100%" }}
          />
        </div>

        {/* Director Section */}
        <div className="container-fluid ">
          <div className="row david">
            <div className="col-md-1"></div>
            <div className="col-md-3">
              <img
                src="images/davidfull.avif"
                alt="Dr. David"
                style={{ width: "100%" }}
              />
            </div>
            <div className="col-md-7 ">
              <div className="david-2ndrow">
                <h1>Dr. David Raju Chitturi</h1>
                <p>Managing Director Miracle Engineering </p>
                <p>Operations & Marketing Director MNRPF, </p>
                <p>Founder Mircale Foundation</p>
                <div className="miracle-imgs">
                  <img
                    className="img1"
                    src="images/Miracle-eng-college.avif"
                    alt="Miracle eng college"
                  />
                  <img
                    className="img2"
                    src="images/Miracle-Organic-Cashewnut-Industries.avif"
                    alt="Miracle Organic Cashewnut Industries"
                  />
                  <img
                    className="img3"
                    src="images/Miracle-Foundation-logo.avif"
                    alt="Miracle Foundation logo"
                  />
                  <img className="img4" src="images/MNRPF.avif" alt="MNRPF" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
