import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        transformOrigin: "0%",
        scaleX: x,
        background: "linear-gradient(90deg, #7c3aed, #06b6d4, #f472b6)",
        zIndex: 100,
        boxShadow: "0 0 12px rgba(124, 58, 237, 0.6)",
      }}
    />
  );
};

export default ScrollProgress;
