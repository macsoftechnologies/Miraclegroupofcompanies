import React from 'react'
import "./Foundation.css";
function Foundation() {
  return (
    <div>
          <div className="wrapper">
            {/* Page Header Start */}
            <div className="page-header">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h2>Foundation</h2>
                        </div>
                        <div className="col-12">
                            <a href="index.html">Home</a>
                            <a href="#">Foundation</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Page Header End */}

            {/* Foundation Description & Images */}
            <div className="container-fluid fn-1st">
                <div className="row fnd-row">
                    <div className="col-md-4 fnd-row1">
                        <img src="images/Miracle-Foundation-logo.avif" alt="Miracle Foundation Logo" />
                        <p>
                            Founded in 2001 under the leadership of Dr. David Chitturi, Miracle Foundation tackles some
                            of Andhra's most pressing developmental challenges with meaningful and innovative
                            interventions.
                        </p>
                        <div className="image-text">
                            UNTOLD STORIES
                        </div>
                    </div>

                    {/* Foundation Image Gallery */}
                    <div className="col-md-8 news-imgs row">
                        <div className="col-md-4">
                            <img className="news1" src="images/fnd1.avif" alt="Foundation Image 1" />
                        </div>
                        <div className="col-md-4">
                            <img className="news1" src="images/fnd2.avif" alt="Foundation Image 2" />
                        </div>
                        <div className="col-md-4">
                            <img className="news1" src="images/fnd2.avif" alt="Foundation Image 3" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Sports Section Banner */}
            <section className="sports-section">
                <div className="sports-overlay">
                    <h1 className="sports-title">Founds for Sports</h1>
                    <p className="sports-subtitle">Under Miracle foundation since 2001</p>
                </div>
            </section>

            {/* Royal T20 Blast News Section */}
            <section className="royal-t20-section py-5">
                <div className="container text-center">
                    <h1 className="display-4 font-weight-bold mb-4">ROYAL T20 BLAST</h1>
                    <p className="lead mb-5">
                        Sponsored for Rural Cricket Development and Talent Hunt for East Godavari District.
                        A total of 120 participants will take part in the Royal T20 Blast Cricket Tournament.
                    </p>

                    {/* Foundation Logo */}
                    <div className="my-4">
                        <img
                            src="images/ROYAL-011.jpg"
                            alt="Miracle Foundation Logo"
                            className="img-fluid foundation-logo"
                        />
                    </div>

                    {/* Player Images */}
                    <div className="row justify-content-center">
                        <div className="col-md-4 mb-4">
                            <img
                                src="images/ROYAL-01.jpg"
                                className="img-fluid rounded shadow"
                                alt="Player 1"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img
                                src="images/ROYAL-02.jpg"
                                className="img-fluid rounded shadow"
                                alt="Player 2"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img
                                src="images/ROYAL-03.jpg"
                                className="img-fluid rounded shadow"
                                alt="Player 3"
                            />
                        </div>
                    </div>

                    {/* Trophy/Event Image */}
                    <div className="row justify-content-center">
                        <div className="col-md-6 mb-4">
                            <img
                                src="images/ROYAL-04.jpg"
                                className="img-fluid rounded shadow"
                                alt="Trophy or Event"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
  )
}

export default Foundation