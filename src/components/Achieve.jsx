import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import kaggle from "../assets/kaggle.webp";
import { SectionWrapper } from "../hoc";
import { achievements } from "../constants";
import { textVariant, simpleFadeIn } from "../utils/motion"; // Use simpleFadeIn

import cp from "../assets/cp.webp";
import cpLight from "../assets/cp-light.webp";
import googlecloud from "../assets/googlecloud.webp";
import googlecloudLight from "../assets/googlecloud-light.webp";

import cwc from "../assets/cwc.webp";
import cwcLight from "../assets/cwc-light.webp";
import { useTheme } from "../context/ThemeContext";
import { terii } from "../assets";
import emfinity from "../assets/emfinity-new.webp";
import emfinityOriginal from "../assets/company/emfinity.webp";

// Map images to achievements
const icons = [cp, kaggle, googlecloud, cwc, terii, emfinity];

const AchievementCard = ({ index, name, description, link }) => {
  const { isLightMode } = useTheme();
  const activeIcons = [...icons];

  // Replace dark variants with light variants in light mode
  if (isLightMode) {
    activeIcons[0] = cpLight;
    activeIcons[1] = kaggle;
    activeIcons[2] = googlecloudLight;
    activeIcons[3] = cwcLight;
    activeIcons[4] = terii;
    activeIcons[5] = emfinityOriginal;
  }

  return (
  <motion.div
    variants={simpleFadeIn(index * 0.05, 0.1)} 
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.01 }}
    className="relative bg-black p-[2px] rounded-lg transition-transform duration-150 w-full max-w-[360px] border border-white/30 hover:border-[#37b54a]"
    whileHover={{ scaleY: 1.05 }}
  >
    <div className="bg-black p-5 rounded-lg flex flex-col items-center w-full relative">
      {/* View button in Top-Right Corner */}
      <a href={link} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-4">
        <button className="px-3 py-1.5 text-base font-bold text-[#37b54a] border border-white/30 bg-black rounded-lg transition-transform duration-200 hover:scale-105 hover:border-[#37b54a]">
          VIEW
        </button>
      </a>
      
      <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center p-3">
        <img src={activeIcons[index]} alt={name} width="64" height="64" className="w-16 h-16 object-contain" loading="lazy" decoding="async" />
      </div>
      
      <h3 className="text-[#37b54a] text-xl font-bold mt-4 text-center">
        {name}
      </h3>
      <p className="mt-2 text-secondary text-lg text-center">{description}</p>
    </div>
  </motion.div>
  );
};
const Achieve = () => {
  return (
    <>
      {/* Heading with blurred dark background for clear visibility */}
      <motion.div
  variants={simpleFadeIn(0.05, 0.1)} 
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.01 }}
  className="mx-auto w-fit px-6 py-4 mt-10 bg-black/80 rounded-xl backdrop-blur-md"
>
  <p className={`${styles.sectionSubText} text-center text-[#37b54a]`}>
    My Achievements
  </p>
  <h2 className={`${styles.sectionHeadText} text-center text-white`}>
    Honours & Achievements
  </h2>
</motion.div>


      {/* Description with same background styling */}
      <motion.div
  variants={simpleFadeIn(0.05, 0.1)} 
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.01 }}
  className="w-full flex justify-center"
>
  <p className="mt-6 text-secondary text-[22px] max-w-3xl leading-[30px] text-center bg-black/80 rounded-xl px-6 py-4 backdrop-blur-md">
    Here are some of my top achievements that highlight my journey.
  </p>
</motion.div>


      {/* Cards */}
      <div className="mt-20 flex flex-wrap justify-center gap-8">
        {achievements.map((achievement, index) => (
          <AchievementCard key={`achievement-${index}`} index={index} {...achievement} />
        ))}
      </div>
    </>
  );
};


export default SectionWrapper(Achieve, "achievement");
