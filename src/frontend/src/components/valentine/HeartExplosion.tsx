/**
 * One-shot heart explosion animation component that spawns a burst of hearts on mount.
 * Hearts animate outward in different directions and fade out using CSS keyframes.
 */
export default function HeartExplosion() {
  // Generate 12 hearts in a circular burst pattern
  const explosionHearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    // Calculate angle for circular distribution
    angle: (i * 360) / 12,
  }));

  return (
    <div className="heart-explosion-container" aria-hidden="true">
      {explosionHearts.map((heart) => (
        <div
          key={heart.id}
          className="explosion-heart"
          style={{
            '--explosion-angle': `${heart.angle}deg`,
          } as React.CSSProperties}
        >
          💜
        </div>
      ))}
    </div>
  );
}
