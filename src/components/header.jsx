import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const Header = () => {
  const headerRef = useRef(null);
  const nameRef = useRef(null);
  const navItemsRef = useRef([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  const login = () => {
    window.location.href = "https://saviourdev.com/login";
  };
  useEffect(() => {
    // GSAP animation for the header
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    // GSAP animation for name
    gsap.fromTo(
      nameRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, delay: 0.3, ease: "back.out" }
    );

    // GSAP animation for nav items with stagger
    gsap.fromTo(
      navItemsRef.current,
      { opacity: 0, y: -15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.6,
        ease: "power2.out",
      }
    );
    
    // Close mobile menu when window is resized to desktop size
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Close mobile menu when clicking a link
  const handleNavLinkClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    
    // Scroll to section after a small delay to allow menu to close
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  const navItems = ["Home", "About", "Services", "Work", "Contact"];

  // Mobile menu variants for animation
  const menuVariants = {
    closed: {
      x: "100%",
      opacity: 0,
      transition: {
        type: "tween",
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      x: "0%",
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const menuItemVariants = {
    closed: { x: 20, opacity: 0 },
    open: (i) => ({ 
      x: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
        delay: i * 0.1
      }
    })
  };

  return (
    <motion.header
      ref={headerRef}
      className="py-3 px-8 md:px-16 lg:px-12 sticky bg-white shadow-md top-0 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo and Name */}
          <motion.div
            ref={nameRef}
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            onClick={scrollToTop}
          >
            <h1 id="logo" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent">
              Adarsh...
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            <ul className="flex space-x-8">
              {navItems.map((item, index) => (
                <li
                  key={item}
                  ref={(el) => (navItemsRef.current[index] = el)}
                  className="relative"
                >
                  <motion.a
                    href={`#${item.toLowerCase()}`}
                    className="font-medium text-gray-700 hover:text-blue-900 transition-colors"
                    whileHover={{
                      scale: 1.05,
                      transition: { duration: 0.2 },
                    }}
                  >
                    {item}
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-900"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logo for desktop only */}
          <div className="h-10 w-10 bg-gradient-to-br from-gray-800 to-blue-900 rounded-full hidden md:flex items-center justify-center shadow-md cursor-pointer" onClick={login}>
            <span className="text-white font-bold text-lg logo">A</span>
          </div>

          {/* Mobile menu button */}
          <motion.div
            className="md:hidden bg-gray-100 p-2 rounded-md"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="flex flex-col space-y-1.5 cursor-pointer">
              <motion.span 
                className="w-6 h-0.5 bg-gray-700 rounded-full"
                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span 
                className="w-6 h-0.5 bg-gray-700 rounded-full"
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span 
                className="w-6 h-0.5 bg-gray-700 rounded-full"
                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              className="absolute top-0 right-0 h-screen w-4/5 max-w-sm bg-white shadow-lg py-20 px-8"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <motion.button
                className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </motion.button>
              
              <ul className="space-y-6">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item}
                    variants={menuItemVariants}
                    custom={i}
                    className="border-b border-gray-100 pb-2"
                  >
                    <a 
                      className="font-medium text-gray-700 hover:text-blue-900 transition-colors text-xl flex items-center"
                      href={`#${item.toLowerCase()}`}
                      onClick={() => handleNavLinkClick(item.toLowerCase())}
                    >
                      {item}
                      <motion.svg 
                        className="w-4 h-4 ml-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                        initial={{ x: -5, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </motion.svg>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile menu logo */}
              <motion.div 
                className="absolute bottom-10 left-8 flex items-center space-x-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
             
                {/* <div>
                  <p className="text-gray-400 text-sm">Adarsh Verma</p>
                  <p className="text-blue-400 text-xs">Web & Android Developer</p>
                </div> */}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;