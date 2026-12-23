import '../assets/style/style.css';
import React
  from 'react';
function Contact() {

    return (
        <>

            <section className="section">

                <div className="heading">
                    <p>GET IN TOUCH</p>
                    <h2>Contact Us</h2>
                </div>

                <div className="contact-info">

                    <h3>Brew Bliss Coffee Shop</h3>

                    <p>📞 +91 7810074430</p>

                    <p>✉ brewbliss@gmail.com</p>

                    <p>📍 Bengaluru, Karnataka, India</p>

                </div>

                <form
                    className="contact-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Thank you for contacting Brew Bliss!");
                        e.currentTarget.reset();
                    }}
                >

                    <input type="text" placeholder="Your Name" required />

                    <input type="email" placeholder="Your Email" required />

                    <input type="text" placeholder="Subject" />

                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        required
                    />

                    <button type="submit" className="btn">
                        Send Message
                    </button>

                </form>

            </section>

            {/* FAQ */}

            <section className="section">

                <div className="heading">
                    <p>HELP CENTER</p>
                    <h2>Frequently Asked Questions</h2>
                </div>

                <div className="faq">

                    <details>
                        <summary>What coffee do you offer?</summary>
                        <p>We offer cappuccino, latte, espresso and cold coffee.</p>
                    </details>

                    <details>
                        <summary>Do you provide takeaway?</summary>
                        <p>Yes, takeaway coffee is available.</p>
                    </details>

                    <details>
                        <summary>Do you have fresh coffee?</summary>
                        <p>Yes, coffee is freshly prepared for customers.</p>
                    </details>

                    <details>
                        <summary>Where is your coffee shop?</summary>
                        <p>Our sample location is Bengaluru, Karnataka.</p>
                    </details>

                </div>

            </section>

            {/* GOOGLE MAP */}

            <section className="section">

                <div className="heading">
                    <h2>Find Our Location</h2>
                </div>

                <iframe
                    title="Brew Bliss location"
                    src="https://www.google.com/maps?q=Bengaluru%20Karnataka&output=embed"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    loading="lazy"
                />

            </section>

        </>
    );
}

export default Contact;