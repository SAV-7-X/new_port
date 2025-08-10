import { useState, useEffect, useRef } from 'react'
import Header from './components/header'
import Hero from './components/hero'
import About from './components/about'
import Services from './components/services'
import './App.css'
import Work from './components/work'
import Contact from './components/contact'
import VisitorTracker from './components/VisitorTracker'
import { motion } from 'framer-motion'

function App() {
  const [count, setCount] = useState(0)
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Rays on grid lines
    const gridSize = 100; // match the new background
    const horizontalLines = Math.floor(window.innerHeight / gridSize);
    const verticalLines = Math.floor(window.innerWidth / gridSize);
    // Only a few rays at a time
    const rays = [];
    // Horizontal rays (left to right)
    for (let i = 1; i < horizontalLines; i += 2) {
      if (Math.random() > 0.7) continue; // Only some lines
      rays.push({
        orientation: 'horizontal',
        y: i * gridSize,
        x: Math.random() * window.innerWidth,
        length: 80 + Math.random() * 30, // much shorter
        width: 3,
        speed: 1.2 + Math.random() * 1.2,
        opacity: 0.45 + Math.random() * 0.15,
        hue: 220
      });
    }
    // Vertical rays (top to bottom)
    for (let i = 1; i < verticalLines; i += 2) {
      if (Math.random() > 0.7) continue; // Only some lines
      rays.push({
        orientation: 'vertical',
        x: i * gridSize,
        y: Math.random() * window.innerHeight,
        length: 80 + Math.random() * 30, // much shorter
        width: 3,
        speed: 1.2 + Math.random() * 1.2,
        opacity: 0.45 + Math.random() * 0.15,
        hue: 220
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Vignette blur (soft fade at edges)
      const vignette = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        Math.min(canvas.width, canvas.height) * 0.4,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.7
      );
      vignette.addColorStop(0, 'rgba(255,255,255,0)');
      vignette.addColorStop(1, 'rgba(245,245,245,0.7)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Draw rays
      rays.forEach(ray => {
        ctx.save();
        ctx.lineWidth = ray.width;
        ctx.shadowColor = `hsla(${ray.hue}, 80%, 60%, ${ray.opacity})`;
        ctx.shadowBlur = 36;
        let grad;
        if (ray.orientation === 'horizontal') {
          grad = ctx.createLinearGradient(ray.x, ray.y, ray.x + ray.length, ray.y);
          grad.addColorStop(0, `hsla(${ray.hue}, 80%, 60%, 0)`);
          grad.addColorStop(0.25, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity})`);
          grad.addColorStop(0.5, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity * 1.2})`);
          grad.addColorStop(0.75, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity})`);
          grad.addColorStop(1, `hsla(${ray.hue}, 80%, 60%, 0)`);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(ray.x, ray.y);
          ctx.lineTo(ray.x + ray.length, ray.y);
        } else {
          grad = ctx.createLinearGradient(ray.x, ray.y, ray.x, ray.y + ray.length);
          grad.addColorStop(0, `hsla(${ray.hue}, 80%, 60%, 0)`);
          grad.addColorStop(0.25, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity})`);
          grad.addColorStop(0.5, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity * 1.2})`);
          grad.addColorStop(0.75, `hsla(${ray.hue}, 80%, 60%, ${ray.opacity})`);
          grad.addColorStop(1, `hsla(${ray.hue}, 80%, 60%, 0)`);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(ray.x, ray.y);
          ctx.lineTo(ray.x, ray.y + ray.length);
        }
        ctx.stroke();
        ctx.restore();
        if (ray.orientation === 'horizontal') {
          ray.x += ray.speed;
          if (ray.x - ray.length > canvas.width) {
            ray.x = -ray.length;
            ray.length = 40 + Math.random() * 30;
            ray.opacity = 0.45 + Math.random() * 0.15;
            ray.hue = Math.floor(Math.random() * 360);
          }
        } else {
          ray.y += ray.speed;
          if (ray.y - ray.length > canvas.height) {
            ray.y = -ray.length;
            ray.length = 40 + Math.random() * 30;
            ray.opacity = 0.45 + Math.random() * 0.15;
            ray.hue = Math.floor(Math.random() * 360);
          }
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <VisitorTracker />
      {/* Global animated rays on grid lines */}
      <canvas ref={canvasRef} className="graph-canvas" />
      <div className="app-vignette" />
      <Header />
      <Hero />
      <About />
      <Services />
      <Work />
      <Contact />
      
      {/* Amazing Footer */}
      <footer className=" text-gray-800 py-16 relative overflow-hidden">
        {/* Animated particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-500 rounded-full"
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: 0.3 + Math.random() * 0.5
              }}
              animate={{ 
                x: [
                  Math.random() * 100 + "%", 
                  Math.random() * 100 + "%", 
                  Math.random() * 100 + "%"
                ],
                y: [
                  Math.random() * 100 + "%", 
                  Math.random() * 100 + "%", 
                  Math.random() * 100 + "%"
                ],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 10 + Math.random() * 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                width: 2 + Math.random() * 4 + "px",
                height: 2 + Math.random() * 4 + "px",
                filter: "blur(1px)"
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1: Logo & About */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4"><span className="text-blue-500">Adarsh..</span></h3>
              <p className="text-gray-600 mb-6">
                Crafting digital experiences with a perfect blend of creativity and technical expertise.
              </p>
              <motion.div 
                className="h-1 w-12 bg-blue-500 mb-6"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                viewport={{ once: true }}
              />
              <div className="flex space-x-4">
                {/* Social Icons with hover effects */}
                {[
                  { icon: "github", href: "#" },
                  { icon: "linkedin", href: "#" },
                  { icon: "twitter", href: "#" },
                  { icon: "instagram", href: "#" }
                ].map((social, i) => (
                  <motion.a
                    key={social.icon}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all"
                    whileHover={{ 
                      scale: 1.2, 
                      backgroundColor: "#3b82f6",
                      color: "#ffffff",
                      rotate: [0, -10, 10, -10, 0]
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <i className={`fab fa-${social.icon}`}></i>
                  </motion.a>
                ))}
              </div>
            </motion.div>
            
            {/* Column 2: Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {["Home", "About", "Services", "Portfolio", "Contact"].map((link, i) => (
                  <motion.li key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <motion.a 
                      href={`#${link.toLowerCase()}`}
                      className="text-gray-600 hover:text-blue-600 flex items-center"
                      whileHover={{ x: 5, color: "#3b82f6" }}
                    >
                      <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* Column 3: Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Contact</h3>
              <ul className="space-y-4">
                {[
                  { icon: "map-marker-alt", text: "Lucknow, India" },
                  { icon: "envelope", text: "sav7crack@gmail.com" },
                  { icon: "phone-alt", text: "+91 9454002295" }
                ].map((item, i) => (
                  <motion.li 
                    key={item.icon}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i + 0.5, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <motion.div 
                      className="text-blue-500 mt-1 mr-3"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                    >
                      <i className={`fas fa-${item.icon}`}></i>
                    </motion.div>
                    <span className="text-gray-600">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* Column 4: Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Stay Updated</h3>
              <p className="text-gray-600 mb-4">Subscribe to my newsletter for the latest updates.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <motion.button
                  className="absolute right-1 top-1 bg-blue-600 text-white px-4 py-2 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: "#2563eb" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </motion.div>
          </div>
          
          {/* Footer bottom */}
          <motion.div 
            className="border-t border-gray-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Adarsh Verma. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 text-sm">Cookies</a>
            </div>
          </motion.div>
          
          {/* Back to top button */}
          {/* <motion.a
            href="#"
            className="absolute bottom-8 right-8 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg"
            whileHover={{ 
              scale: 1.1,
              boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)"
            }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            viewport={{ once: true }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
            </svg>
          </motion.a> */}
        </div>
      </footer>
    </>
  )
}

export default App
