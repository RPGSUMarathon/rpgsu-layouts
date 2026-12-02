import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Logo from "../../img/logo-intermission.png";
import { SocialMediaContainer } from "./IntermissionInfo/SocialMedia";

const infoElements = [
  <SocialMediaContainer key={1} />,
  <div className="" key={2}>
    <img src={Logo} />
  </div>,
];

export const IntermissionInfoContainer = () => {
  const [currentComponentIndex, setCurrentComponentIndex] = useState(0);
  const infoContainerRef = useRef(null);

  useEffect(() => {
    if (infoElements.length <= 1) return;

    const interval = setInterval(() => {
      if ("startViewTransition" in document) {
        (document as Document).startViewTransition(() => {
          setCurrentComponentIndex((prev) => (prev + 1) % infoElements.length);
        });
      } else {
        setCurrentComponentIndex((prev) => (prev + 1) % infoElements.length);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full h-[200px] bg-(--color-offline-info)/10 theme-border-box place-content-center p-5"
      ref={infoContainerRef}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentComponentIndex}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5 }}
          className="block w-full"
        >
          {infoElements[currentComponentIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
