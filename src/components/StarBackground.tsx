
import { useEffect, useState } from "react";

type Star = {
  id: number;
  size: number;
  x: number;
  y: number;
  opacity: number;
  duration: number;
};

type Meteor = {
  id: number;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
};

const StarBackground = () => {
  const [stars, setStars] = useState<Star[]>([]);
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotionPreference = () => {
      setReducedMotion(motionPreference.matches);
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    const generateStars = () => {
      const numberOfStars = Math.min(
        250,
        Math.floor(
          (window.innerWidth * window.innerHeight) / 7000
        )
      );

      const newStars: Star[] = Array.from(
        { length: numberOfStars },
        (_, id) => ({
          id,
          size: Math.random() * 2.5 + 1,
          x: Math.random() * 100,
          y: Math.random() * 100,
          opacity: Math.random() * 0.6 + 0.3,
          duration: Math.random() * 4 + 2,
        })
      );

      setStars(newStars);
    };

    const generateMeteors = () => {
      const newMeteors: Meteor[] = Array.from(
        { length: 5 },
        (_, id) => ({
          id,
          size: Math.random() * 2 + 1,
          x: Math.random() * 100,
          y: Math.random() * 40,
          delay: Math.random() * 12,
          duration: Math.random() * 3 + 3,
        })
      );

      setMeteors(newMeteors);
    };

    generateStars();
    generateMeteors();

    let resizeTimeout: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(resizeTimeout);

      resizeTimeout = setTimeout(generateStars, 200);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      motionPreference.removeEventListener(
        "change",
        updateMotionPreference
      );
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={reducedMotion ? "star-static" : "star"}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.y}%`,
            left: `${star.x}%`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {/* Meteors */}
      {!reducedMotion &&
        meteors.map((meteor) => (
          <div
            key={meteor.id}
            className="meteor"
            style={{
              width: `${meteor.size * 30}px`,
              height: `${meteor.size * 2}px`,
              top: `${meteor.y}%`,
              left: `${meteor.x}%`,
              animationDelay: `${meteor.delay}s`,
              animationDuration: `${meteor.duration}s`,
            }}
          />
        ))}
    </div>
  );
};

export default StarBackground;
