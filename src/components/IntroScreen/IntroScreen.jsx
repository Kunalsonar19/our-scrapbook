import React, { useRef, useState, useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import styles from "./IntroScreen.module.scss";

const IntroScreen = () => {
  const { progress } = useProgress();

  const introRef = useRef(null);

  const [displayProgress, setDisplayProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimePassed(true);
    }, 2500); // Keep intro visible for at least 2.5 seconds

    return () => clearTimeout(timer);
  }, []);

  // Smooth progress animation
  useEffect(() => {
    let animationFrame;

    const animate = () => {
      setDisplayProgress((prev) => {
        const diff = progress - prev;

        if (Math.abs(diff) < 0.2) {
          return progress;
        }

        return prev + diff * 0.08;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrame);
  }, [progress]);

  // Fade out only after loader reaches 100%
  useGSAP(() => {
    if (displayProgress >= 99.9 && minTimePassed) {
      gsap.delayedCall(0.8, () => {
        gsap.to(introRef.current, {
          opacity: 0,
          scale: 0.985,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => {
            setVisible(false);
          },
        });
      });
    }
  }, [displayProgress]);

  if (!visible) return null;

  return (
    <div ref={introRef} className={styles.intro}>
      <div className={styles.logo}>❤️</div>

      <h1>Our Scrapbook</h1>

      <p>Every page has a memory.</p>

      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{
            width: `${displayProgress}%`,
          }}
        />
      </div>

      <div className={styles.percent}>{Math.round(displayProgress)}%</div>
    </div>
  );
};

export default IntroScreen;
