import '../assets/style/style.css';
import React
     from 'react';

function About() {

    return (
        <>

            <section className="about section">

                <img
                    src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
                    alt="Our coffee shop"
                />

                <div data-aos="fade-left">

                    <p>OUR HISTORY</p>

                    <h2>Welcome To Brew Bliss</h2>

                    <p>
                        Brew Bliss is a coffee shop created
                        for people who love fresh coffee,
                        premium quality and relaxing moments.
                    </p>

                    <p>
                        Our mission is to provide excellent
                        coffee and friendly customer service.
                    </p>

                </div>

            </section>

            <section className="section">

                <div className="heading">
                    <h2>Our Values</h2>
                </div>

                <div className="product-grid">

                    <div className="quality-card">
                        <h2>🌱</h2>
                        <h3>Fresh Ingredients</h3>
                        <p>Quality ingredients in every cup.</p>
                    </div>

                    <div className="quality-card">
                        <h2>☕</h2>
                        <h3>Best Coffee</h3>
                        <p>Carefully prepared coffee.</p>
                    </div>

                    <div className="quality-card">
                        <h2>❤️</h2>
                        <h3>Our Passion</h3>
                        <p>Making every coffee moment special.</p>
                    </div>

                </div>

            </section>

        </>
    );
}

export default About;     