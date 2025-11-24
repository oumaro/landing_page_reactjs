import "./Features.css";



function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="features-title">Features</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Natural Enzyme Exfoliation (The Gentle Scrubber)</h3>
            <p>Feature: Utilizes Papaya and Pineapple Fruit Enzymes Benefit: Gently lifts away dull, dead skin cells without the harshness or abrasion of physical scrubs. This non-irritating exfoliation immediately refines skin texture and boosts natural luminosity.</p>
          </div>

          <div className="feature-card">
            <h3>Vitamin C Infusion (The Brightener)</h3>
            <p>Feature: Fortified with stabilized Vitamin C Benefit: Works to even skin tone, fade the look of dark spots, and fight free radicals. This leaves your skin looking visibly brighter and provides essential antioxidant protection, helping you achieve a uniform, glowing complexion.</p>
          </div>

          <div className="feature-card">
            <h3>pH-Balanced & Non-Stripping (The Skin Protector)</h3>
            <p>Feature: Dermatologist-tested, pH-balanced formula Benefit: Cleanses thoroughly while preserving your skin’s natural moisture barrier. Your skin feels soft, hydrated, and refreshed after cleansing—never dry, tight, or irritated.</p>
          </div>

          <div className="feature-card">
            <h3>Lightweight Hydrating Base (The Comfort Factor)</h3>
            <p>Feature: Creamy, Gel-to-Foam Texture with Glycerin Benefit: Provides a comforting, rich lather that hydrates the skin while cleansing. Unlike drying cleansers, the infusion of Glycerin ensures the skin is left supple and soft, making the washing experience feel luxurious and preventing that post-cleanse tight feeling..</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
