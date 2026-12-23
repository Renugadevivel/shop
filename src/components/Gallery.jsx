import '../assets/style/style.css';
import React
     from 'react';
const photos = [
    "photo-1495474472287-4d71bcdd2085",
    "photo-1509042239860-f550ce710b93",
    "photo-1442512595331-e89e73853f31",
    "photo-1497515114629-f71d768fd07c",
    "photo-1511920170033-f8396924c348",
    "photo-1445116572660-236099ec97a0",
    
];

function Gallery() {

    return (
        <section className="section">

            <div className="heading">
                <p>OUR BEAUTIFUL MOMENTS</p>
                <h2>Coffee Gallery</h2>
            </div>

            <div className="gallery-grid">

                {photos.map((photo, index) => (

                    <img
                        data-aos="zoom-in"
                        key={index}
                        src={`https://images.unsplash.com/${photo}?w=700`}
                        alt={`Coffee gallery ${index + 1}`}
                    />

                ))}

            </div>

        </section>
    );
}

export default Gallery;