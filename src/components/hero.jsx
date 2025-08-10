import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import Lottie from "lottie-react";
import developerAnimation from "../assets/lotties/developer-animation.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95, rotate: -5 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 700,
      damping: 30,
    },
  },
};

const skillVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 20,
      delay: i * 0.08,
    },
  }),
};

const Hero = () => {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const descRef = useRef(null);
  const skillsRef = useRef(null);
  const buttonsRef = useRef(null);

  // For parallax scrolling effect
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const skills = ["PHP (Yes I know)", "Java (Love)", "Kotlin (Cooler java)", "Laravel (Love)", "Android", "React (ofcourse)"];

  return (
    <motion.section
      ref={heroRef}
      className="relative md:px-12 min-h-screen overflow-hidden px-0 bg-transparent py-16 md:py-24"
      style={{ opacity }}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            className="order-2 md:order-1"
            variants={itemVariants}
          >
            <motion.h1
              ref={nameRef}
              className="text-4xl md:text-5xl  lg:text-5xl font-bold mb-4"
              variants={itemVariants}
              whileHover={{ scale: 1.08, rotate: 2, color: "#2563eb" }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <span className="inline-block logo text-gray-700"> Hey  Buddy . Its &nbsp; </span>
              <motion.span
                className="inline-block  bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent lg:my-4"
                whileHover={{
                  scale: 1.15,
                  rotate: -3,
                  color: "#f59e42",
                  transition: { duration: 0.2 },
                }}
                id="logo"
              >
                Adarsh..
              </motion.span>
            </motion.h1>

<motion.p
  ref={descRef}
  className="text-base md:text-base text-gray-700 mb-6 leading-relaxed italic"
  variants={itemVariants}
>
  Just <span className="text-blue-500  font-semibold">Adarsh</span> here, building things that (usually) work well. My apps are crafted with <span className="text-blue-500 font-semibold">care</span>, <span className="text-blue-500 font-semibold">curiosity</span>, and a healthy dose of <span className="text-blue-500 font-semibold">Stack Overflow</span> plus lots of. <span className="text-blue-500 font-semibold">Coffee</span>
</motion.p>


            <motion.div
              ref={skillsRef}
              className="mb-8"
              variants={itemVariants}
            >
              <p className="text-gray-800 mb-3 font-medium">Tech Stack:</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-gray-100 text-gray-800 font-medium shadow-sm"
                    custom={i}
                    variants={skillVariants}
                    whileHover={{
                      scale: 1.15,
                      backgroundColor: "#1e3a8a",
                      color: "#ffffff",
                      rotate: [0, 6, -6, 0],
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              ref={buttonsRef}
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-400 text-white rounded-full font-medium shadow-md hover:shadow-lg"
                whileHover={{ scale: 1.12, backgroundColor: "#2563eb" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                variants={itemVariants}
                onClick={() => {
                  document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Projects
              </motion.button>
              <motion.button
                className="px-6 py-3 border-2 border-gray-800 text-gray-800 rounded-full font-medium hover:bg-gray-50"
                whileHover={{ scale: 1.12, backgroundColor: "#f59e42", color: "#fff" , borderColor: "#f59e42"}}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                variants={itemVariants}
                onClick={() => {
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contact Me
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.5 }}
          >
            <div className="relative w-full max-w-md">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-gray-400 to-blue-200 rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.08, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              ></motion.div>
              <Lottie
                animationData={developerAnimation}
                className="w-full h-auto"
                loop={true}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-30 cursor-pointer"
        animate={{
          y: [0, 10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        onClick={() => {
          document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <div className="flex flex-col items-center hidden md:flex">
          <span className="text-gray-700 text-sm mb-2">Scroll Down</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-800"
          >
            <path
              d="M12 5V19M12 19L5 12M12 19L19 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;