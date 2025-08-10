import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import me from "../assets/images/me.png";

const About = () => {
  const aboutRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(aboutRef, { once: false, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const timeline = gsap.timeline();
      
      // Animate title with characters staggered
      const titleChars = titleRef.current.querySelectorAll(".char");
      timeline.fromTo(
        titleChars,
        { 
          opacity: 0, 
          y: 20,
        },
        { 
          opacity: 1, 
          y: 0, 
          stagger: 0.03,
          duration: 0.5, 
          ease: "back.out(1.7)" 
        }
      );
      
      // Animate content
      timeline.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );
      
      // Animate stats
      const statItems = statsRef.current.querySelectorAll(".stat-item");
      timeline.fromTo(
        statItems,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, stagger: 0.15, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.5"
      );
    }
  }, [isInView]);

  // Split title text into spans for character animation
  const renderTitle = (text) => {
    return (
      <div className="title-wrapper logo">
        {text.split("").map((char, i) => (
          <span key={i} className="char inline-block logo">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
    );
  };

  return (
    <section 
      ref={aboutRef}
      id="about"
      className="py-16 md:py-24"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <motion.div 
          className="mb-16 text-center"
          ref={titleRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        >
          {/* <div className="inline-block mb-2">
            <motion.div
              className="h-1 w-10 bg-blue-900 mx-auto mb-2"
              initial={{ width: 0 }}
              animate={isInView ? { width: 40 } : { width: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            ></motion.div>
            <span className="text-gray-700 font-medium">Get to know</span>
          </div> */}
          <h2 className="text-3xl logo md:text-4xl lg:text-5xl font-bold text-gray-700">
            {renderTitle("Who's this Adarsh guy?")}
          </h2>
          <motion.div
            className="h-1 w-24 bg-blue-900 mx-auto mt-2"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : { width: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left column with profile image and decorative elements */}
          <motion.div 
            className="md:col-span-5 relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative z-10 mx-auto max-w-sm">
              {/* Main image with decorative border */}
              <div className="rounded-lg overflow-hidden rotate-3 shadow-xl border-4 md:border-8 border-white">
                {/* <div className="aspect-[4/5] bg-blue-400 flex items-center justify-center text-white text-lg font-bold">
                  <span>Busy coding</span>
                </div> */}
                <img src={me} className="aspect-[5/5]" alt="" />
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -bottom-6 -left-6 w-28 h-28 rounded-lg bg-white p-2 shadow-lg -rotate-6 z-20"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="w-full h-full rounded bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <span className="block text-gray-800 font-bold text-xl">1</span>
                    <span className="block text-gray-600 text-xs">Year Exp.</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white p-2 shadow-lg z-20"
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.5, rotate: -20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="w-full h-full rounded-full bg-blue-400 flex items-center justify-center text-white">
                  <div className="text-center">
                    <span className="block font-semibold text-xs">Web &</span>
                    <span className="block font-bold text-sm">Android</span>
                  </div>
                </div>
              </motion.div>

              {/* Background decorative shape */}
              <div className="absolute w-full h-full -bottom-4 -right-4 bg-gray-200 rounded-lg -z-10"></div>
            </div>
          </motion.div>

          {/* Right column with about content */}
          <div className="md:col-span-7" ref={contentRef}>
            <motion.div
              className="bg-white p-6 md:p-8 rounded-lg shadow-lg border-l-4 border-blue-900"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Adarsh Verma</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                A passionate and innovative developer with expertise in building user-friendly web and mobile applications. My journey in technology has equipped me with a strong foundation in both design and functionality.
              </p>
              
              <div className="mb-6">
                <h4 className="text-gray-700 font-semibold mb-3">Education</h4>
                <ul className="space-y-3">
                  <motion.li 
                    className="flex items-start"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <span className="text-blue-900 mr-2">▹</span>
                    <div>
                      <span className="font-medium text-gray-800">Bachelor of Technology in Computer Science</span>
                      <span className="block text-gray-600 text-sm">Currently Pursuing</span>
                    </div>
                  </motion.li>
                  <motion.li 
                    className="flex items-start"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <span className="text-blue-900 mr-2">▹</span>
                    <div>
                      <span className="font-medium text-gray-800">Diploma in Information Technology</span>
                      <span className="block text-gray-600 text-sm">Completed</span>
                    </div>
                  </motion.li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-gray-700 font-semibold mb-3">Professional Journey</h4>
                <p className="text-gray-700 leading-relaxed">
                  With one year of hands-on experience in web and Android development, I've had the opportunity to work on various projects that have sharpened my technical skills and problem-solving abilities. I'm passionate about creating efficient, elegant solutions that provide exceptional user experiences.
                </p>
              </div>

              <motion.div 
                className="flex flex-wrap gap-2"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <a 
                  href="#contact" 
                  className="px-6 py-2 bg-gradient-to-r from-blue-400 to-blue-400 text-white rounded-full font-medium shadow-md hover:shadow-lg inline-flex items-center"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Let's Connect</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </motion.div>
            </motion.div>

            {/* Stats section */}
            <div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6"
              ref={statsRef}
            >
              <motion.div 
                className="stat-item bg-white p-4 rounded-lg shadow-md border-t-4 border-blue-400 text-center"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="block text-3xl font-bold text-gray-800">10+</span>
                <span className="text-gray-700 text-sm">Projects</span>
              </motion.div>
              <motion.div 
                className="stat-item bg-white p-4 rounded-lg shadow-md border-t-4 border-orange-400 text-center"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="block text-3xl font-bold text-gray-800">6+</span>
                <span className="text-gray-700 text-sm">Technologies</span>
              </motion.div>
              <motion.div 
                className="stat-item bg-white p-4 rounded-lg shadow-md border-t-4 border-blue-400 text-center"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="block text-3xl font-bold text-gray-800">2+</span>
                <span className="text-gray-700 text-sm">Industries</span>
              </motion.div>
              <motion.div 
                className="stat-item bg-white p-4 rounded-lg shadow-md border-t-4 border-orange-400 text-center"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="block text-3xl font-bold text-gray-800">1</span>
                <span className="text-gray-700 text-sm">Year Exp.</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;