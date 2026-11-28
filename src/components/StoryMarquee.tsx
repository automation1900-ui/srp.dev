function MarqueeSequence() {
  return (
    <>
      <span className="story-item">Websites</span>
      <span className="story-item" aria-hidden="true">
        <svg width="48" height="22" viewBox="0 0 100 24" fill="none">
          <path d="M0 16 C25 4, 45 28, 70 16 S90 4, 100 16" stroke="#4EA3E0" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M88 10 L100 16 L88 22"
            stroke="#4EA3E0"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="story-item light">for</span>
      <span className="story-item grad">real businesses</span>
      <span className="story-item" aria-hidden="true">
        <svg width="24" height="34" viewBox="0 0 24 34" fill="none">
          <path
            d="M18 2 L8 18 L18 34"
            stroke="#4EA3E0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.7"
          />
        </svg>
      </span>
      <span className="story-item">Online Stores</span>
      <span className="story-item" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z" fill="#4EA3E0" />
        </svg>
      </span>
      <span className="story-item">Business Websites</span>
      <span className="story-item light">with</span>
      <span className="story-item grad">Booking Systems</span>
      <span className="story-item">Web Applications</span>
      <span className="story-item light">Frontend &amp; Backend</span>
      <span className="story-item grad">Built to grow</span>
    </>
  );
}

export function StoryMarquee() {
  return (
    <section className="story-marquee-section" aria-label="Web development services">
      <div className="story-ambient-glow" />
      <p className="story-tag-header">What I Build</p>
      <div className="story-track">
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </section>
  );
}
