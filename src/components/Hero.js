import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1>Build Your Modern Landing Page</h1>
        <p>
"Experience the softest start to your skincare routine. This luxurious, cloud-like cleanser gently lifts away makeup, environmental pollutants, and daily grime without stripping your skin's vital moisture barrier. Infused with soothing Aloe Vera and Hyaluronic Acid, it transforms cleansing from a chore into a moment of restorative self-care. It rinses completely clean, leaving your skin feeling supple, perfectly balanced, and never tight—just fresh, dewy, and ready to absorb your next steps. Perfect for all skin types, especially those prone to sensitivity or dryness."        </p>

        {/* --- BIG IMAGE HERE --- */}
        <img 
          src="https://img.freepik.com/premium-vector/cosmetics-product-sale-social-media-advertisement-poster-design-vector-with-blue-color_1003782-1812.jpg?semt=ais_hybrid&w=740&q=80" 
          alt="Landing Page Illustration" 
          className="hero-image"
        />

        <button className="hero-btn" >Shop Now</button>
      </div>
    </section>
  );
}

export default Hero;
