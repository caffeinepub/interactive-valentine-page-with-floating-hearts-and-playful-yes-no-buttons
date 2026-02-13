/**
 * Background component that renders multiple floating heart elements with smooth CSS animations.
 * Optimized for mobile performance using transform and opacity only.
 */
export default function FloatingHeartsBackground() {
  // Generate 15 hearts with varied animation properties
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    // Stagger start positions across viewport width
    left: `${(i * 7) % 100}%`,
    // Vary animation duration for natural movement
    duration: `${8 + (i % 5) * 2}s`,
    // Stagger animation delays
    delay: `${(i * 0.8) % 6}s`,
    // Vary sizes
    size: i % 3 === 0 ? 'large' : i % 2 === 0 ? 'medium' : 'small',
  }));

  return (
    <div className="floating-hearts-background" aria-hidden="true">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`floating-heart floating-heart-${heart.size}`}
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
          }}
        >
          💜
        </div>
      ))}
    </div>
  );
}
