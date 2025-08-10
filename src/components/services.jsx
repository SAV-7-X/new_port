import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Service cards data with sarcastic descriptions
const services = [
  {
    id: 1,
    title: "Web Development",
    description: "I'll build you a website so good, your competitors will accidentally bookmark it. Oops, was that your traffic increasing?",
    icon: "💻",
    color: "#2563eb",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    id: 2,
    title: "Mobile Apps",
    description: "Apps so addictive, you'll need a support group. \"Hi, I'm Dave and I can't stop using this app that Adarsh built.\"",
    icon: "📱",
    color: "#059669",
    gradient: "from-emerald-400 to-teal-600"
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Designs so intuitive, even your grandma who still prints emails will navigate it like a pro. No offense, Grandma.",
    icon: "🎨",
    color: "#d97706",
    gradient: "from-amber-400 to-orange-600"
  },
  {
    id: 4,
    title: "Backend Development",
    description: "I'll handle all the boring stuff you don't see, so you can take credit for how amazing everything works. You're welcome.",
    icon: "⚙️",
    color: "#7c3aed",
    gradient: "from-purple-500 to-violet-700"
  },
  {
    id: 5,
    title: "API Integration",
    description: "Making different systems talk to each other like they're best friends at a coffee shop. \"Hey Google, high five Spotify!\"",
    icon: "🔌",
    color: "#be123c",
    gradient: "from-rose-400 to-red-600"
  },
  {
    id: 6,
    title: "Bug Extermination",
    description: "I hunt bugs with the determination of a cat chasing a laser pointer. Except I actually catch mine. Sorry, kitties.",
    icon: "🐞",
    color: "#0891b2",
    gradient: "from-cyan-400 to-sky-600"
  }
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25,
    },
  },
};

// Split title text into spans for character animation
const renderTitle = (text) => {
  return (
    <div className="title-wrapper">
      {text.split("").map((char, i) => (
        <motion.span 
          key={i} 
          className="char inline-block logo"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.5, 
            delay: i * 0.03,
            ease: "backOut"
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

// Service Card Component - extracted for better organization
const ServiceCard = ({ service }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group perspective"
      variants={cardVariants}
      whileHover="hover"
    >
      <div className="flex items-center justify-center">
        <div 
          className="relative w-full h-full cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main card */}
          <div 
            className={`
              relative w-full h-full bg-white rounded-lg border-2 border-gray-100
              transition-all duration-300 ease-out transform-gpu
              ${isHovered 
                ? 'shadow-2xl translate-y-[-8px] border-blue-400' 
                : 'shadow-lg hover:shadow-xl'
              }
            `}
            style={{
              transformStyle: 'preserve-3d',
              transform: isHovered 
                ? 'perspective(1000px) rotateX(-2deg) rotateY(5deg) translateY(-8px)' 
                : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)'
            }}
          >
            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400 rounded-t-lg" />
            
            {/* Card content */}
            <div className="p-8 h-full flex flex-col relative overflow-hidden">
              
              {/* Background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <div className="grid grid-cols-8 gap-1 h-full">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-blue-400 rounded-full animate-pulse" 
                      style={{animationDelay: `${i * 0.1}s`}} 
                    />
                  ))}
                </div>
              </div>
              
              {/* Icon section */}
              <div className="relative z-10 mb-6">
                <div 
                  className={`
                    w-16 h-16 rounded-xl flex items-center justify-center text-2xl
                    border-2 transition-all duration-300 transform
                    ${isHovered 
                      ? 'bg-blue-400 border-blue-400 text-white scale-110 rotate-3' 
                      : 'bg-white border-gray-200 text-blue-400 hover:border-blue-400'
                    }
                  `}
                >
                  <span className="filter drop-shadow-sm">{service.icon}</span>
                </div>
                
                {/* Icon shadow effect */}
                <div 
                  className={`
                    absolute top-2 left-2 w-16 h-16 rounded-xl bg-orange-400 -z-10
                    transition-all duration-300 transform
                    ${isHovered ? 'translate-x-1 translate-y-1 opacity-20' : 'translate-x-0 translate-y-0 opacity-0'}
                  `}
                />
              </div>
              
              {/* Title section */}
              <div className="mb-4 relative z-10">
                <h3 className="text-2xl font-bold text-gray-700 mb-2 leading-tight">
                  {service.title}
                </h3>
                
                {/* Animated underline */}
                <div className="relative">
                  <div 
                    className={`
                      h-0.5 bg-orange-400 rounded-full transition-all duration-500
                      ${isHovered ? 'w-16' : 'w-8'}
                    `}
                  />
                  <div 
                    className={`
                      absolute top-0 h-0.5 bg-blue-400 rounded-full transition-all duration-700 delay-100
                      ${isHovered ? 'w-8 translate-x-16' : 'w-0 translate-x-8'}
                    `}
                  />
                </div>
              </div>
              
              {/* Description */}
              <p className="text-gray-700 leading-relaxed flex-grow text-sm relative z-10 mb-6">
                {service.description}
              </p>
              
              {/* Action section */}
              <div className="flex items-center justify-between relative z-10">
                {/* CTA Button */}
                <button
                  className={`
                    px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform
                    border-2 flex items-center group
                    ${isHovered 
                      ? 'bg-blue-400 border-blue-400 text-white shadow-lg scale-105' 
                      : 'bg-white border-gray-200 text-gray-700 hover:border-blue-400 hover:text-blue-400'
                    }
                  `}
                >
                  <span className="mr-2 text-sm">Explore</span>
                  <div 
                    className={`
                      transition-transform duration-300
                      ${isHovered ? 'translate-x-1' : 'group-hover:translate-x-1'}
                    `}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
                
                {/* Status indicator */}
                <div className="flex items-center space-x-2">
                  <div 
                    className={`
                      w-2 h-2 rounded-full transition-all duration-300
                      ${isHovered ? 'bg-orange-400 shadow-lg' : 'bg-gray-300'}
                    `}
                  />
                  <span className="text-xs text-gray-500 font-medium">
                    {isHovered ? 'Active' : 'Ready'}
                  </span>
                </div>
              </div>
              
              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 p-4">
                <div 
                  className={`
                    w-8 h-8 border-r-2 border-b-2 transition-all duration-300
                    ${isHovered ? 'border-orange-400 opacity-100' : 'border-gray-200 opacity-50'}
                  `}
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-6 right-6 space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`
                      w-1 h-1 rounded-full transition-all duration-500
                      ${isHovered ? 'bg-blue-400 opacity-100' : 'bg-gray-300 opacity-30'}
                    `}
                    style={{
                      animationDelay: `${i * 200}ms`,
                      animation: isHovered ? 'pulse 2s infinite' : 'none'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Enhanced shadow */}
          <div 
            className={`
              absolute inset-0 bg-blue-400 rounded-lg -z-10 transition-all duration-500
              ${isHovered 
                ? 'opacity-10 blur-xl scale-105 translate-y-2' 
                : 'opacity-0 blur-sm scale-100 translate-y-0'
              }
            `}
          />
        </div>
      </div>
      
      {/* Reflection effect */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-b from-transparent to-white opacity-0 group-hover:opacity-30 transition-opacity duration-300"
        style={{ 
          transform: "rotateX(180deg) translateY(100%)",
          filter: "blur(10px)"
        }}
      />
    </motion.div>
  );
};

// Background Decorative Elements Component
const BackgroundElements = () => (
  <div className="absolute inset-0 overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full opacity-20"
        style={{
          width: Math.random() * 300 + 50,
          height: Math.random() * 300 + 50,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          background: `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.1)`,
          filter: "blur(50px)"
        }}
        animate={{
          x: [0, Math.random() * 40 - 20],
          y: [0, Math.random() * 40 - 20],
        }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 10 + Math.random() * 20,
          ease: "easeInOut"
        }}
      />
    ))}
  </div>
);

// Animated Particles Component
const AnimatedParticles = () => (
  <div className="absolute inset-0">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 bg-white rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          opacity: Math.random() * 0.5 + 0.3
        }}
        animate={{
          y: [0, Math.random() * -30 - 10],
          opacity: [0.5, 0],
          scale: [1, Math.random() * 0.5 + 0.5]
        }}
        transition={{
          duration: Math.random() * 2 + 1,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeOut"
        }}
      />
    ))}
  </div>
);

// Main Services Component
const Services = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="py-24 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <BackgroundElements />

      <div className="container mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header Section */}
        <motion.div 
          className="mb-20 text-center"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={titleVariants}
        >
          <motion.div 
            className="inline-block mb-3 px-6 py-2 rounded-full bg-blue-400 text-white font-medium shadow-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            The Fun Part
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-gray-700 mt-4">
            {renderTitle("What Can I Do For You?")}
          </h2>
          
          <motion.div
            className="h-1.5 w-24 bg-blue-400 mx-auto mt-6 rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 120 } : { width: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          
          <motion.p 
            className="mt-8 text-gray-600 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4 }}
          >
            Besides drinking <span className="italic">way</span> too much coffee and making terrible coding puns, 
            here are some things I'm actually good at. No, seriously. I promise.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-24 text-center relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="relative z-10 py-12 px-8 rounded-2xl overflow-hidden">
            {/* Background gradient */}
            {/* <div className="absolute inset-0 bg-blue-400 opacity-90 rounded-2xl" /> */}
            
            {/* Animated particles */}
            {/* <AnimatedParticles /> */}
            
            <h3 className="text-3xl font-bold text-gray-700 mb-4 relative">Ready to bring your ideas to life?</h3>
            <p className="text-blue-900 mb-8 max-w-xl mx-auto relative">
              Let's collaborate and create something amazing together. No pressure, but your competitors are probably contacting me right now.
            </p>
            <motion.button
              className="px-8 py-3 bg-gray-100 border-2 border-gray-100 text-blue-600  rounded-full font-medium shadow-sm"
              initial={{ scale: 1 }}
              animate={{ scale: isInView ? 1.05 : 1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="flex items-center ">
                <span>Get Started</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;