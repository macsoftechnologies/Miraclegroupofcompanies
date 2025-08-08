import React from 'react';
import "./About.css";

const About = () => {
  return (
    <div>
       <div className="wrapper">
            {/* Page Header Start */}
            <div className="page-header">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h2>About Us</h2>
                        </div>
                        <div className="col-12">
                            <a href="index.html">Home</a>
                            <a href="#">About Us</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Page Header End */}

            {/* About Start */}
            <div className="about wow fadeInUp" data-wow-delay="0.1s">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5 col-md-6">
                            <div className="about-img">
                                <img src="images/Miracle-eng-college-bg-white.avif" alt="Image" />
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-6">
                            <div className="section-header text-center">
                                <p>Welcome to Miracle Engineering</p>
                                <h2>Over <strong>25</strong> Years</h2>
                            </div>
                            <div className="about-text text-center">
                                <p>Our Ambitions higher.</p>
                                <p>Our Commitment deeper.</p>
                                <p>And our Efforts greater.</p>
                                <p>This is my dream for Miracle Engineering</p>
                            </div>
                        </div>
                    </div>

                    <div className="row align-items-center">
                        <div className="col-md-6 about-david">
                            <h1>Dr. David Raju Chitturi</h1>
                            <p>Managing Director Miracle Engineering</p>
                            <p>Operations & Marketing Director MNRPF,</p>
                            <p>Founder Mircale Foundation</p>
                        </div>
                        <div className="col-md-6">
                            <img src="images/David-sir-special-pic.avif" alt="" style={{ width: '100%' }} />
                        </div>
                    </div>
                </div>
            </div>
            {/* About End */}

        {/* <!-- carousel start --> */}
        <div id="carousel" class="carousel slide upd" data-ride="carousel">
            <ol class="carousel-indicators">
                <li data-target="#carousel" data-slide-to="0" class="active"></li>
                <li data-target="#carousel" data-slide-to="1"></li>
                <li data-target="#carousel" data-slide-to="2"></li>
                <li data-target="#carousel" data-slide-to="3"></li>
                <li data-target="#carousel" data-slide-to="4"></li>
                <li data-target="#carousel" data-slide-to="5"></li>
                <li data-target="#carousel" data-slide-to="6"></li>
            </ol>
            <div class="carousel-inner">
                <div class="carousel-item active">
                    <img src="images/cr1.png" class="carousel-img" alt="Carousel Image"/>


                </div>

                <div class="carousel-item">
                    <img src="images/cr2.png" class="carousel-img" alt="Carousel Image"/>

                </div>

                <div class="carousel-item">
                    <img src="images/cr3.png" class="carousel-img" alt="Carousel Image"/>

                </div>

                <div class="carousel-item">
                    <img src="images/cr4.png" class="carousel-img" alt="Carousel Image"/>

                </div>
                <div class="carousel-item">
                    <img src="images/cr5.png" class="carousel-img" alt="Carousel Image"/>

                </div>
                <div class="carousel-item">
                    <img src="images/cr6.png" class="carousel-img" alt="Carousel Image"/>

                </div>
                <div class="carousel-item">
                    <img src="images/cr7.png" class="carousel-img" alt="Carousel Image"/>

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


            {/* Global Summit Start */}
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-1"></div>
                    <div className="col-md-4">
                        <img src="images/Global-Summit-2023.avif" alt="" width="50%" />
                        <p className="global-p">Global Investors Summit:</p>
                        <p className="global-p">Andhra Pradesh receives</p>
                        <p className="global-p">340 investment proposals</p>
                        <p className="global-p">worth Rs 13 lakh crore</p>
                    </div>
                    <div className="col-md-3">
                        <img className="global-img1" src="images/global1.avif" alt="" />
                    </div>
                    <div className="col-md-4">
                        <img className="global-img" src="images/global2.avif" alt="" />
                        <img className="global-img" src="images/global3.avif" alt="" />
                    </div>
                </div>
            </div>
            {/* Global Summit End */}

            {/* News Start */}
            <div className="container-fluid news">
                <h1>Cricketer to Industrialist</h1>
                <h2>Success Creator</h2>
                <div className="row">
                    <div className="col-md-6 news-imgs row">
                        {[1, 2, 3].map((img) => (
                            <div className="col-md-4" key={img}>
                                <img className="news1" src={`images/news${img}.avif`} alt={`news${img}`} />
                            </div>
                        ))}
                    </div>
                    <div className="col-md-6 news-data">
                        <h2>DAVID RAJU CHITTURI</h2>
                        <p>
                            Mechanical engineer with 18 years of experience in different countries:
                            SEMBAWANG SHIP YARD Singapore, SBM OFFSHORE Australia, PAN UNITED Singapore,
                            M/s RAS LAFAN INDUSTRIAL CITY RAS GAS AND QATAR PETROLEUM Doha Qatar, M/s PORTS DOUGLAS Australia,
                            VISAKHA CONTAINER TERMINAL PVT LTD Vizag, M/s ADYARD ABUDHABI L.L.C Abudubai,
                            CHANDRA ENGINEERING Kakinada, SRI SAI OIL FIELD SERVICES Kakinada, GSPC MUD STORAGE TANKS Kakinada.
                            We carried out Oil storage tanks, Barges, Ship Building & repairs, Oil and Gas projects Dockyard,
                            Design & Development of Warship Machinery and Naval Technical Projects.
                        </p>
                    </div>
                </div>
            </div>
            {/* News End */}

            {/* Future Sections like Facts or FAQs can be re-enabled if needed */}
            {/* 
            <div className="fact">...</div>
            <div className="faqs">...</div> 
            */}
        </div>
    </div>
  )
}

export default About