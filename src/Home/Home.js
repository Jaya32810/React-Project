import "./Home.css";

function Home() {
  return (
    <>
      <section className="home">
        <img src="https://www.orchidhotel.com/static/website/img/hotels/panchgani/homepage_slider/homepage_slider.webp" alt="Hotel Lobby" width="1000" height="500"></img>
        <div className="Intro-text">
            <h1>Welcome to Luxury Hotel</h1>
            <p>
                Hotel is one of India's premier hospitality destinations, offering luxurious accommodations and exceptional service. Founded in 2010 by visionary entrepreneurs Rajesh Sharma and Priya Patel, 
                our hotel provides world-class amenities including fine dining, spa services, conference facilities, and personalized guest experiences. We cater to business travelers, families, and leisure seekers with a wide range of rooms, suites, and event spaces.
            </p>
            <p>
                At Hotel, we prioritize guest comfort with modern technology, secure bookings, swift check-ins, and tailored recommendations to make your stay unforgettable.
            </p>
        </div>
       
        <div className="Awards">
            <h1>Our Facilities</h1>
        
                <p>Room Service</p>
                <p>Restaurant </p>
                <p>Free WiFi & AC</p>
                <p>Swimming pool</p>
                <p>Laundry</p>
                <p>Indoor Games</p>
                    <img src="https://image-tc.galaxy.tf/wijpeg-7k881pc08w6eu0yg0ewdb7r9z/91ab891d-64db-4cb7-9d44-7fae1f8d906b-1.jpg?rotate=0&crop=0%2C0%2C1449%2C1084&width=1920"height="550" width="800" alt="Our Facilities"/>
        </div>
        <div className="footer-hotel">
            <footer>
                <p>&copy; 2026 Grand Hotel Management</p>
            </footer>
        </div>
      </section>
    </>
  );
}

export default Home;