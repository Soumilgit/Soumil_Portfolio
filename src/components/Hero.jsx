import { useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { DownloadCVMarquee } from "../Marquees/downloadCVMarquee";
import { hero } from "../constants";
import { SectionWrapper } from "../hoc";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiX } from "react-icons/si";
import { FiExternalLink } from 'react-icons/fi';
import codolio from "../assets/codolio.webp";
import kaggle from "../assets/kaggle.webp";
import { simpleFadeIn } from "../utils/motion"; 
import { ScrambledText } from "./ScrambledText";

// DEFAULT_ASSETS moved to preprocessing script

const openX = () => {
  const webLink = "https://x.com/SoumilMukh6476";
  window.open(webLink, "_blank");
};

const Hero = ({ onHeroLoaded }) => {
  const { title, icon } = hero[0];

  // 👇 Trigger callback when Hero loads
  useEffect(() => {
    const timeout = setTimeout(() => {
      onHeroLoaded?.(true);
    }, 100);
    return () => clearTimeout(timeout);
  }, [onHeroLoaded]);

  const infoCards = [
    {
      title: "Find Me Online",
      content: (
        <div className="space-y-3">
          <a href="https://github.com/Soumilgit" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200">
            <FaGithub className="text-black bg-white rounded-full p-[2px]" size={20} /> GitHub <FiExternalLink />
          </a>
          <a href="https://leetcode.com/u/user9257Wi/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200">
            <SiLeetcode className="text-[#FFA116]" size={20} /> LeetCode <FiExternalLink />
          </a>
          <a href="https://www.linkedin.com/in/soumilm30/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200">
            <FaLinkedin className="text-[#0A66C2]" size={20} /> LinkedIn <FiExternalLink />
          </a>
        </div>
      )
    },
    {
      title: "Social & More",
      content: (
        <div className="space-y-3">
          <a href="https://codolio.com/profile/uQSHdtbA" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200">
            <img src={codolio} alt="" width="40" height="40" className="w-5 h-5" loading="lazy" decoding="async" /> Codolio <FiExternalLink />
          </a>
          <button
            onClick={openX}
            className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200"
          >
            <SiX className="text-white" size={20} /> X <FiExternalLink />
          </button>
          <a href="https://www.kaggle.com/soumilmukhopadhyay" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#37b54a] transition-colors hover:underline font-semibold text-blue-200">
            <img src={kaggle} alt="" width="20" height="20" className="w-5 h-5 object-contain" /> Kaggle <FiExternalLink />
          </a>
        </div>
      )
    },
    {
      title: "Education & Passions",
      content: (
        <div className="space-y-2">
          <p><span className="font-bold text-white">- Degree:</span> Computer Engineer</p>
          <p><span className="font-bold text-white">- 1st Passion:</span> Problem Solving</p>
          <p><span className="font-bold text-white">- 2nd Passion:</span> Mathematics</p>
          <p><span className="font-bold text-white">- 3rd Passion:</span> Birdwatching</p>
        </div>
      )
    },
    {
      title: "Engineering Focus",
      content: (
        <div className="space-y-2">
          <p className="text-gray-100">- .NET and C# applications</p>
          <p className="text-gray-100">- Full-stack React experiences</p>
          <p className="text-gray-100">- AI-enabled products</p>
          <p className="text-gray-100">- Open Source contributions</p>
        </div>
      )
    },
  ];

  return (
    <section className="relative flex flex-col xl:flex-row h-auto justify-center items-center px-4 sm:px-8 bg-cover bg-center mt-12 md:mt-20 gap-8 md:gap-12 max-w-7xl mx-auto overflow-hidden">
      {/* Left Column - Profile and Main Info */}
      <div className="flex w-full flex-col items-center gap-6 xl:w-2/5 xl:items-start">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border border-white/30 flex-shrink-0 backdrop-blur-sm bg-black/10"
        >
          <img 
            src={icon} 
            alt={title} 
            width="224"
            height="224"
            className="w-full h-full object-cover"
            loading="eager"
            fetchpriority="high"
          />
        </motion.div>

        {/* Main Text */}
        <motion.h1
          variants={simpleFadeIn(0.05, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.01 }}
          className={`${styles.heroHeadText} h-[84px] overflow-hidden`}
        >
          <ScrambledText text="Hi! I'm" />
        </motion.h1>

        <motion.p
          variants={simpleFadeIn(0.05, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.01 }}
          className={`${styles.heroSubText} text-white-100 mt-2 h-[30px] overflow-hidden`}
        >
          <ScrambledText text="Soumil Mukhopadhyay." />
        </motion.p>

        {/* Download Button */}
        <div className="mt-2 w-full flex justify-center xl:justify-start">
          <div className="relative w-fit">
            <a
              href={`./SoumilM_ELI_Resume.pdf?v=${Date.now()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-fit mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.025, duration: 0.25 }}
                className="w-32 sm:w-36 h-10 border border-white/30 rounded-full bg-[#37b54a]/90 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 hover:bg-white/90 hover:text-[#37b54a]"
              >
                <DownloadCVMarquee />
              </motion.div>
            </a>
          </div>
        </div>
      </div>

      {/* Right Column - Info Cards */}
      <div className="w-full xl:w-3/5 xl:-ml-24 xl:pr-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {infoCards.map((card, index) => (
  <motion.div 
    key={index}
    variants={simpleFadeIn(index * 0.1, 0.03)} 
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.01 }}
    className="bg-black/80 backdrop-blur-sm rounded-xl p-5 border border-white/30 transition-all duration-300 cursor-pointer hover:border-[#37b54a] flex flex-col"
    style={{ minHeight: "220px", minWidth: "100%" }}
  >
    <h3 className="text-[#37b54a] font-bold mb-4 text-lg">{card.title}</h3>
    <div className="text-gray-200 flex-grow overflow-hidden">
      {card.content}
    </div>
  </motion.div>
))}

        </div>
      </div>
    </section>
  );
}

export default SectionWrapper(Hero, "hero");
