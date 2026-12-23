import '../assets/style/style.css';
import React
  from 'react';

const products = [
    {
        name: "Cappuccino",
        price: "₹150",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
    },
    {
        name: "Cold Coffee",
        price: "₹180",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700"
    },
    {
        name: "Espresso",
        price: "₹120",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700"
    }
];

function Home() {

    return (
        <>

            {/* HERO */}

            <section className="hero">

                <div className="hero-content" data-aos="fade-up">

                    <p>WELCOME TO BREW BLISS</p>

                    <h1>
                        Fresh Coffee <br />
                        <span>Happy Moments</span>
                    </h1>

                    <p>
                        Discover the perfect taste of freshly
                        brewed premium coffee.
                    </p>

                    <a href="/menu" className="btn">
                        Explore Menu
                    </a>

                </div>

            </section>

            {/* MOVING TEXT */}

            <div className="moving-text">
                <div className="moving-track">
                    FRESH COFFEE ✦ PREMIUM BEANS ✦
                    PERFECT TASTE ✦ HAPPY MOMENTS ✦
                    FRESH COFFEE ✦ PREMIUM BEANS ✦
                    PERFECT TASTE ✦ HAPPY MOMENTS ✦
                </div>
            </div>

            {/* ABOUT */}

            <section className="about section">

                <img
                    data-aos="fade-right"
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900"
                    alt="Coffee preparation"
                />

                <div data-aos="fade-left">

                    <h2>More Than Just Coffee</h2>

                    <p>
                        We believe every cup of coffee
                        tells a beautiful story. Our coffee
                        is prepared using carefully selected
                        premium beans.
                    </p>

                    <a href="/about" className="btn">
                        Read More
                    </a>

                </div>

            </section>

            {/* PRODUCTS */}

            <section className="section">

                <div className="heading">
                    <p>OUR SPECIAL MENU</p>
                    <h2>Popular Coffee</h2>
                </div>

                <div className="product-grid">

                    {products.map((item, index) => (

                        <div
                            className="product-card"
                            data-aos="zoom-in"
                            key={item.name}
                        >

                            <img src={item.image} alt={item.name} />

                            <h3>{item.name}</h3>

                            <p>Fresh and delicious coffee.</p>

                            <h4>{item.price}</h4>

                        </div>

                    ))}

                </div>

            </section>

            {/* AUTOMATIC CAROUSEL */}

            <section className="section slider-section">

                <div className="heading">
                    <p>OUR COFFEE COLLECTION</p>
                    <h2>Coffee Moments</h2>
                </div>

                <div className="carousel">

                    <div className="carousel-track">

                        {[
                            "photo-1495474472287-4d71bcdd2085",
                            "photo-1509042239860-f550ce710b93",
                            "photo-1445116572660-236099ec97a0",
                            "photo-1497515114629-f71d768fd07c",
                            "photo-1495474472287-4d71bcdd2085",
                            "photo-1509042239860-f550ce710b93",
                            "photo-1445116572660-236099ec97a0",
                            "photo-1497515114629-f71d768fd07c"
                        ].map((photo, index) => (

                            <img
                                key={index}
                                src={`https://images.unsplash.com/${photo}?w=700`}
                                alt={`Coffee collection ${index + 1}`}
                            />

                        ))}

                    </div>

                </div>

            </section>

            {/* WHY CHOOSE US */}

            <section className="section quality">

                <div className="heading">
                    <p>WHY CHOOSE US</p>
                    <h2>Our Special Quality</h2>
                </div>

                <div className="product-grid">

                    <div className="quality-card" data-aos="fade-up">
                        <h2>🌱</h2>
                        <h3>Premium Beans</h3>
                        <p>Carefully selected coffee beans.</p>
                    </div>

                    <div className="quality-card" data-aos="fade-up">
                        <h2>☕</h2>
                        <h3>Fresh Coffee</h3>
                        <p>Freshly prepared every day.</p>
                    </div>

                    <div className="quality-card" data-aos="fade-up">
                        <h2>❤️</h2>
                        <h3>Made With Love</h3>
                        <p>Every cup is made with care.</p>
                    </div>

                </div>

            </section>

            {/* CUSTOMER REVIEWS */}

            <section className="section">

                <div className="heading">
                    <p>CUSTOMER FEEDBACK</p>
                    <h2>Our Customer Reviews</h2>
                </div>

                <div className="product-grid">

                    <div className="review-card">
                        <h3>Priya</h3>
                        <h4>★★★★★</h4>
                        <p>Amazing coffee and beautiful atmosphere!</p>
                    </div>

                    <div className="review-card">
                        <h3>Arun</h3>
                        <h4>★★★★★</h4>
                        <p>Excellent taste and friendly service!</p>
                    </div>

                    <div className="review-card">
                        <h3>Divya</h3>
                        <h4>★★★★★</h4>
                        <p>My favourite coffee shop!</p>
                    </div>

                </div>

            </section>

        </>
    );
}

export default Home;