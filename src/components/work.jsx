import { useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import updescoaec from "../assets/images/updescoaex.png";
import hcm from "../assets/images/hcm.png";
import rafiIn from "../assets/images/rafi_in.png";
import rafiCom from "../assets/images/raficom.png";
import groscopeIn from "../assets/images/groscope_in.png";
import rajpay from "../assets/images/rajpay.png";
import bankbc from "../assets/images/bankbc.png";
import defaultImg from "../assets/images/def.png";

const projects = [
  { 
    id: 1,
    name: "Updesco AEC", 
    title: "updescoaec.com",
    description: "A comprehensive government portal for architectural and engineering consultancy services. Because apparently, even the government needs a website that doesn't crash when more than three people visit it.",
    technologies: ["PHP", "MySQL", ],
    features: ["User authentication", "Document management", "Project tracking"],
    image: updescoaec,
    category: "Government"
  },
  { 
    id: 2,
    name: "UPHCM", 
    title: "uphcm.com",
    description: "Hot Cooked Meal distribution system for government welfare programs. Making sure no one goes hungry while bureaucrats debate portion sizes.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Meal tracking", "Distribution management", "Reporting dashboard"],
    image: hcm,
    category: "Government"
  },
  { 
    id: 3,
    name: "EduTech Platform", 
    title: "edutech-platform.com",
    description: "Educational technology platform with interactive courses and progress tracking. Where learning meets technology, and students actually show up.",
    technologies: ["React", "Laravel", "MySQL"],
    features: ["Video courses", "Progress tracking", "Interactive quizzes"],
    image: defaultImg,
    category: "Education"
  },

  { 
    id: 5,
    name: "Groscope", 
    title: "login.groscope.in",
    description: "Secure authentication portal with multi-factor security. Fort Knox would be jealous of this login system.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Secure authentication", "User management", "Access control"],
    image: groscopeIn,
    category: "Payments"
  },
  { 
    id: 6,
    name: "RafiFinTech", 
    title: "rafifintech.in",
    description: "Technology solutions platform for businesses with custom integrations. Making business processes smoother than a freshly waxed car.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Business solutions", "API integrations", "Custom dashboards"],
    image: rafiIn,
    category: "Business"
  },
  { 
    id: 7,
    name: "Groscope", 
    title: "login.groscope.com",
    description: "International portal with localization support for global users. Because the world is bigger than just one country, shocking revelation.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Localization", "OAuth integration", "User profiles"],
    image: defaultImg,
    category: "Finance"
  },
  { 
    id: 8,
    name: "Lucknow Hitech Developers", 
    title: "lucknowhitech.com",
    description: "Real estate platform with property listings and virtual tours. Where dreams meet reality, and budgets meet harsh truths.",
    technologies: ["React", "Laravel", "MySQL"],
    features: ["Property listings", "Virtual tours", "Appointment booking"],
    image: defaultImg,
    category: "Real Estate"
  },
  { 
    id: 9,
    name: "RajPay Gateway", 
    title: "rajpay.in",
    description: "Secure payment gateway supporting multiple payment methods. Making online transactions safer than your wallet in a crowded market.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Multiple payment options", "Transaction security", "Merchant dashboard"],
    image: rajpay,
    category: "Finance"
  },
  { 
    id: 10,
    name: "Bank BC Portal", 
    title: "bankbc.org",
    description: "Comprehensive banking services portal with account management. Where banking meets convenience, finally.",
    technologies: ["PHP", "Laravel", "MySQL"],
    features: ["Account information", "Service listings", "Customer support"],
    image: bankbc,
    category: "Banking"
  }
];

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

const cardVariants = {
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

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.05,
    },
  }),
};

// Category colors
const getCategoryColor = (category) => {
  const colors = {
    Government: "bg-blue-400",
    Education: "bg-orange-400",
    Finance: "bg-blue-400",
    Security: "bg-gray-700",
    Business: "bg-orange-400",
    Global: "bg-blue-400",
    "Real Estate": "bg-gray-700",
    Banking: "bg-blue-400"
  };
  return colors[category] || "bg-gray-700";
};

const Work = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  return (
    <section 
      ref={sectionRef}
      id="work"
      className="py-24 "
    >
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-block mb-4 px-6 py-2 rounded-full bg-blue-400 text-white font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
          >
            Portfolio Showcase
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-700 mb-4">
            Featured Projects
          </h2>
          
          <motion.div
            className="h-1 w-20 bg-orange-400 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : { width: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          />
          
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A collection of web applications that actually work as intended. Revolutionary, I know.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
              variants={cardVariants}
              whileHover={{ y: -5 }}
            >
              {/* Project Image with Hover Effect */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Category Badge */}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-medium ${getCategoryColor(project.category)}`}>
                  {project.category}
                </div>
                
                {/* Visit Website Button - Appears on Hover */}
                <motion.div
                  className="absolute inset-0 bg-gray-700 bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.button
                    className="px-6 py-2 bg-white text-gray-700 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(`https://${project.title}`, "_blank")}
                  >
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                      Visit Website
                    </span>
                  </motion.button>
                </motion.div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                {/* Project Title & Website */}
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-700 mb-1">{project.name}</h3>
                  <p className="text-blue-400 text-sm font-medium">{project.title}</p>
                </div>
                
                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <motion.span
                        key={i}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium"
                        custom={i}
                        variants={tagVariants}
                        whileHover={{ 
                          backgroundColor: "#60a5fa",
                          color: "#ffffff"
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Key Features
                  </h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li 
                        key={i}
                        className="flex items-center text-xs text-gray-600"
                      >
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <motion.button
                  className="w-full py-2.5 bg-gray-700 text-white rounded font-medium text-sm hover:bg-blue-400 transition-colors duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open(`https://${project.title}`, "_blank")}
                >
                  Visit Page
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className=" rounded-lg p-8 text-gray-700">
            <h3 className="text-2xl text-gray-700 font-bold mb-4">
              Impressed? You Should Be.
            </h3>
            <p className="text-blue-900 mb-6 max-w-2xl mx-auto">
              These are just the highlights. There's more where that came from - 
              projects that actually solve real problems instead of creating new ones.
            </p>
            <motion.button
              className="px-8 py-3 bg-gray-100 text-blue-400 rounded-full shadow-sm border-2 border-gray-100 font-medium transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="flex items-center justify-center">
                <span>View Complete Portfolio</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default Work;