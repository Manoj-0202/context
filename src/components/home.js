import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaMicrophoneAlt, FaClipboardList } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/home.css";

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/start-learning");
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="container hero-container">
        <motion.div
          className="intro-card"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="heading">Welcome to Study Mate 🎓</h1>
          <p className="subtext">
            The smart & fun way to learn — for students, kids, and lifelong learners.
            Upload materials, generate questions, speak & explain, and practice with MCQs!
          </p>

          
        </motion.div>

        {/* Features Section */}
        <div className="features-grid">
          <motion.div className="feature-card" whileHover={{ scale: 1.05 }}>
            <FaBookOpen className="feature-icon" />
            <h3>Smart Q&A</h3>
            <p>AI creates custom questions & answers from your study material instantly.</p>
          </motion.div>

          <motion.div className="feature-card" whileHover={{ scale: 1.05 }}>
            <FaMicrophoneAlt className="feature-icon" />
            <h3>Speak & Learn</h3>
            <p>Explain topics in your own words and get instant feedback.</p>
          </motion.div>

          <motion.div className="feature-card" whileHover={{ scale: 1.05 }}>
            <FaClipboardList className="feature-icon" />
            <h3>MCQ Practice</h3>
            <p>Challenge yourself with AI-generated multiple choice quizzes.</p>
          </motion.div>
        </div>
        <motion.button
            className="get-started-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGetStarted}
          >
            🚀 Start Learning Now
          </motion.button>
      </div>
    </div>
  );
};

export default Home;
