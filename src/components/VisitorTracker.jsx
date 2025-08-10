import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const VisitorTracker = () => {
  const [showModal, setShowModal] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientIP, setClientIP] = useState('');

  // Get client IP address
  const getClientIP = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      setClientIP(data.ip);
      return data.ip;
    } catch (error) {
      console.error('Error getting IP:', error);
      // Fallback to another service
      try {
        const fallbackResponse = await fetch('https://ipapi.co/json/');
        const fallbackData = await fallbackResponse.json();
        setClientIP(fallbackData.ip);
        return fallbackData.ip;
      } catch (fallbackError) {
        console.error('Error with fallback IP service:', fallbackError);
        return '';
      }
    }
  };

  // Sarcastic greetings
  const sarcasticGreetings = [
    "Welcome, glad to have you here!",
    "Nice to see you around,",
    "Thanks for stopping by,",
    "Hey there! I'm excited you're checking this out.",
    "Appreciate your visit,",
    "Hope you're enjoying the portfolio,",
    "Let's build something great together,",
    "Exploring ideas? You've come to the right place,",
    "Thanks for taking the time to explore,",
    "Curious minds make the best visitors — welcome,",
  ];

  const requestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("Latitude:", position.coords.latitude);
          console.log("Longitude:", position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location:", error.message);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  // Get random greeting
  const getRandomGreeting = (name) => {
    const greeting = sarcasticGreetings[Math.floor(Math.random() * sarcasticGreetings.length)];
    return `${greeting} ${name}!`;
  };

  // Check if visitor ID exists in cache
  const checkCachedVisitorId = () => {
    try {
      return localStorage.getItem('visitorId');
    } catch (error) {
      console.error("Error accessing localStorage:", error);
      return null;
    }
  };

  // Save visitor ID to cache
  const cacheVisitorId = (id) => {
    try {
      localStorage.setItem('visitorId', id);
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };

  // Check visitor API
  const checkVisitor = async () => {
    try {
      const visitorId = checkCachedVisitorId();
      
      const response = await fetch('https://saviourdev.com/api/portfolio/check-visitor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: visitorId || null
        })
      });

      const data = await response.json();
      
      if (data.message === "Visitor data retrieved successfully" && data.data) {
        toast.info(getRandomGreeting(data.data.name), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      } else {
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error checking visitor:", error);
      setShowModal(true);
    }
  };

  // Add new visitor
  const addVisitor = async (e) => {
    e.preventDefault();
    
    if (!visitorName) {
      toast.error("Please tell us your name. We promise not to sell it to the highest bidder.", {
        position: "top-center",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Get IP if not already fetched
      const ipAddress = clientIP || await getClientIP();

      const response = await fetch('https://saviourdev.com/api/portfolio/add-visitor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: visitorName,
          ip_address: ipAddress, // Now sending the actual IP
          company_name: companyName || ''
        })
      });

      const data = await response.json();
      
      if (data.message === "Visitor added successfully" && data.data && data.data.id) {
        cacheVisitorId(data.data.id);
        setShowModal(false);
        
        toast.success(getRandomGreeting(visitorName), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      } else {
        toast.error("Something went wrong. The internet gremlins are at it again.", {
          position: "top-center",
        });
      }
    } catch (error) {
      console.error("Error adding visitor:", error);
      toast.error("Failed to register your visit. Our servers are probably taking a coffee break.", {
        position: "top-center",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

const addVisitorWithoutName = async (e) => {
  // e.preventDefault();

  try {
    // Ensure IP is available
    const ipAddress = clientIP || await getClientIP();

    const response = await fetch('https://saviourdev.com/api/portfolio/add-visitor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'unknown',
        ip_address: ipAddress,
        company_name: ''
      })
    });

    const data = await response.json();

    if (data.message === "Visitor added successfully" && data.data?.id) {
      setShowModal(false);
      // Optionally: cacheVisitorId(data.data.id);
      // Optionally: show a toast here
    } else {
      toast.error(
        "Something went wrong. The internet gremlins are at it again.",
        { position: "top-center" }
      );
    }
  } catch (error) {
    console.error("Error adding visitor:", error);
    // Optionally: show a toast here
  }
};

  // Initialize component
  useEffect(() => {
    const initializeComponent = async () => {
      // Get IP address first
      await getClientIP();
      
      // Request location
      requestLocation();
      
      // Check visitor
      if (document.readyState === 'complete') {
        checkVisitor();
      } 
    };

    initializeComponent();
  }, []);

  return (
    <>
      <ToastContainer />
      
      {/* Visitor Registration Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="px-6 py-4 bg-blue-400 text-white">
                <h3 className="text-xl font-bold">Welcome to my Portfolio!</h3>
                <p className="text-blue-100">I'd love to know who's checking out my work</p>
                {clientIP && (
                  <p className="text-xs text-blue-200 mt-1">
                    Your IP: {clientIP}
                  </p>
                )}
              </div>
              
              <form onSubmit={addVisitor} className="p-6">
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="visitor-name">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="John Doe"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="company-name">
                    Company Name <span className="text-gray-400">(Optional)</span>
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Awesome Inc."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                  <p className="mt-1 text-xs text-gray-500 italic">
                    Don't worry, this is just for me to brag about later.
                  </p>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <motion.button
                    type="button"
                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100"
                      onClick={() => {
    setShowModal(false);
    addVisitorWithoutName();
  }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Maybe Later
                  </motion.button>
                  <motion.button
                    type="submit"
                    className="px-4 py-2 bg-blue-400 text-white rounded-md hover:bg-blue-500 flex items-center"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      "Say Hello!"
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VisitorTracker;