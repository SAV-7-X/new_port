import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const contactRef = useRef(null);
  const isInView = useInView(contactRef, { once: false, margin: "-100px" });
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    submitting: false,
    error: false
  });
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
  };

  // For title animation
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
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    console.log("Form submitted:", { name, email, subject, message });

    fetch("https://saviourdev.com/api/portfolio/send-mail", {
      method: "POST",
      body: JSON.stringify({ name:name, email:email, subject:subject, message:message }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (response.ok) {
          setFormStatus({ submitted: true, submitting: false, error: false });
          form.reset();
        } else {
           toast.error("The server is in the wrong zone currently", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
                  setFormStatus({ submitted: true, submitting: false, error: true });

        }
      })
      .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
         toast.error("The server is in the sleeping zone right now", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        setFormStatus({ submitted: true, submitting: false, error: true });
      });

          
    
    // Simulate form submission
    setTimeout(() => {
          setFormStatus({ submitted: true, submitting: false, error: false });
    }, 1500);
  };

  return (
    <>
    <ToastContainer/>   
     <section 
      ref={contactRef}
      id="contact"
      className="py-24 relative overflow-hidden"
    >
      {/* Background decorative elements */}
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
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="mb-16 text-center"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div 
            className="inline-block mb-3 px-6 py-2 rounded-full bg-blue-400 text-white font-medium shadow-lg"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            Let's Talk
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-gray-700 mt-4">
            {renderTitle("Get In Touch")}
          </h2>
          
          <motion.div
            className="h-1.5 w-24 bg-blue-400 mx-auto mt-6 rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 120 } : { width: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          
          <motion.p 
            className="mt-8 text-gray-600 max-w-2xl mx-auto text-lg"
            variants={itemVariants}
          >
            Ready to turn your digital dreams into reality? Or just want to tell me how my portfolio made your day? 
            Either way, I'm all ears. And yes, I actually respond to emails.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div 
            className="lg:col-span-2"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.div 
              className="bg-white rounded-lg p-8 shadow-lg border-t-4 border-blue-400 h-full"
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold text-gray-700 mb-6">Contact Details</h3>
              
              <div className="space-y-8">
                {/* Email */}
                <motion.div 
                  className="flex items-start"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="bg-blue-400 rounded-full p-3 mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700">Email</h4>
                    <p className="text-gray-600 mb-1">For professional inquiries:</p>
                    <a 
                      href="mailto:sav7crack@gmail.com" 
                      className="text-blue-400 hover:underline font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      sav7crack@gmail.com
                    </a>
                    <p className="text-gray-500 text-sm mt-2 italic">
                      Response time: Faster than Amazon delivery, slower than pizza.
                    </p>
                  </div>
                </motion.div>
                
                {/* Phone */}
                <motion.div 
                  className="flex items-start"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="bg-orange-400 rounded-full p-3 mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700">Phone</h4>
                    <p className="text-gray-600 mb-1">For urgent matters:</p>
                    <a 
                      href="tel:+919876543210" 
                      className="text-blue-400 hover:underline font-medium"
                    >
                      +91 9454002295
                    </a>
                    <p className="text-gray-500 text-sm mt-2 italic">
                      Available weekdays 9am-6pm IST. Weekends by appointment (or bribery with coffee).
                    </p>
                  </div>
                </motion.div>
                
                {/* Location */}
                <motion.div 
                  className="flex items-start"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="bg-blue-400 rounded-full p-3 mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-700">Location</h4>
                    <p className="text-gray-600">Lucknow, India</p>
                    <p className="text-gray-500 text-sm mt-2 italic">
                      Working remotely since before it was cool. My code travels even when I don't.
                    </p>
                  </div>
                </motion.div>
                
                {/* Social Media */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-700 mb-3">Connect Online</h4>
                  <div className="flex space-x-4">
                    {[
                      { name: "LinkedIn", icon: "linkedin", color: "bg-[#0077B5]", href: "#" },
                      { name: "GitHub", icon: "github", color: "bg-[#333]", href: "#" },
                      { name: "Twitter", icon: "twitter", color: "bg-[#1DA1F2]", href: "#" },
                      { name: "Instagram", icon: "instagram", color: "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45]", href: "#" }
                    ].map((social, i) => (
                      <motion.a
                        key={social.icon}
                        href={social.href}
                        className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center text-white shadow-md`}
                        whileHover={{ 
                          scale: 1.2, 
                          rotate: [0, -10, 10, -10, 0],
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                        }}
                        whileTap={{ scale: 0.9 }}
                        title={social.name}
                      >
                        <i className={`fab fa-${social.icon}`}></i>
                      </motion.a>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mt-3 italic">
                    Follow for code snippets, tech jokes, and occasional existential crises.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-3"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.form 
              className="bg-white rounded-lg p-8 shadow-lg border-t-4 border-orange-400"
              variants={itemVariants}
              onSubmit={handleSubmit}
            >
              <h3 className="text-2xl font-bold text-gray-700 mb-6">Send a Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="name">
                    Name
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="email">
                    Email
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="subject">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                  placeholder="Project Inquiry"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="message">
                  Message
                </label>
                <textarea 
                  id="message" 
                  rows="5" 
                  name="message"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="Tell me about your project, or just say hi!"
                  required
                ></textarea>
                <p className="text-gray-500 text-xs mt-2 italic">
                  Pro tip: "I have a budget" are magic words that get faster responses.
                </p>
              </div>
              
              <div className="flex justify-between items-center">
                <motion.button
                  type="submit"
                  className={`px-8 py-3 rounded-full font-medium shadow-md flex items-center ${
                    formStatus.submitted 
                      ? "bg-green-500 text-white" 
                      : "bg-blue-400 text-white hover:bg-blue-500"
                  }`}
                  whileHover={!formStatus.submitted ? { scale: 1.05 } : {}}
                  whileTap={!formStatus.submitted ? { scale: 0.95 } : {}}
                  disabled={formStatus.submitting || formStatus.submitted}
                >
                  {formStatus.submitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : formStatus.submitted ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </>
                  )}
                </motion.button>
                
                <a 
                  href="mailto:sav7crack@gmail.com" 
                  className="text-gray-500 hover:text-blue-400 text-sm underline"
                >
                  Or email me directly
                </a>
              </div>
              
              {formStatus.submitted && (
                <motion.div 
                  className="mt-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-md"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="font-medium">Thanks for reaching out!</p>
                  <p className="text-sm">I'll get back to you faster than you can say "responsive design".</p>
                </motion.div>
              )}
            </motion.form>
          </motion.div>
        </div>
        
        
        
        {/* Final CTA */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="relative z-10 py-12 px-8 rounded-lg overflow-hidden  ">
            <h3 className="text-3xl font-bold text-gray-700 mb-4 relative">Ready to start your next project?</h3>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto relative">
              Let's create something amazing together. I promise to make the process as painless as possible. Well, mostly painless.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="mailto:sav7crack@gmail.com"
                className="px-8 py-3 bg-blue-400 text-white rounded-full font-medium shadow-md"
                whileHover={{ scale: 1.05, backgroundColor: "#3b82f6" }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  Email Me
                </span>
              </motion.a>
              <motion.a
                href="tel:+919454002295"
                className="px-8 py-3 border-2 border-gray-700 text-gray-700 rounded-full font-medium"
                whileHover={{ scale: 1.05, backgroundColor: "#f59e42", color: "#fff", borderColor: "#f59e42" }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  Call Me
                </span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
      {/* Back to Top Button */}
      <motion.button
        className="fixed bottom-8 right-8 w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white shadow-lg z-50"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        }}
        whileHover={{ 
          scale: 1.1,
          backgroundColor: "#3b82f6",
          boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)"
        }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
        </svg>
      </motion.button>
    </section>
    </>

  );
};

export default Contact; 