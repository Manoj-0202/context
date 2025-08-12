import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUpload,
  FaQuestionCircle,
  FaMicrophoneAlt,
  FaClipboardCheck,
} from "react-icons/fa";
import "../styles/startlearning.css";

const StartLearning = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Trigger file selection
  const handleFileSelectClick = (e) => {
    e.stopPropagation();
    fileInputRef.current.click();
  };

  // Store selected file name
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) setSelectedFile(file);
  };

  // Upload file to backend
  const handleFileUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setIsUploading(true);

    try {
      const response = await fetch("http://localhost:5000/upload-context", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to upload file");

      const data = await response.json();
      alert(`✅ File uploaded successfully: ${data.message || selectedFile.name}`);
      setSelectedFile(null); // reset
    } catch (error) {
      console.error("Upload error:", error);
      alert("❌ Error uploading file. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleClick = (step) => {
    alert(`You clicked on: ${step}`);
  };

  return (
    <div className="container start-learning-container">
      <h1 className="page-title">🚀 Start Your Learning Journey</h1>
      <p className="page-subtext">Follow these steps to learn smarter and faster.</p>

      <div className="learning-grid">
        {/* Upload Content */}
        <motion.div
          className="learning-card button-card"
          whileHover={{ scale: 1.05 }}
        >
          <FaUpload className="card-icon" />
          <h3>Upload Content</h3>
          <p>Upload PDFs, DOCX, or notes to get started.</p>

          {/* File name preview */}
          {selectedFile && (
            <p className="file-name">📄 {selectedFile.name}</p>
          )}

          <div className="upload-actions">
            <button className="upload-btn" onClick={handleFileSelectClick}>
              Select File
            </button>
            <button
              className="upload-btn"
              onClick={handleFileUpload}
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </button>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt"
          />
        </motion.div>

        {/* Pre Q&A */}
        <motion.div
          className="learning-card button-card"
          whileHover={{ scale: 1.05 }}
          onClick={() => handleClick("Pre Questions & Answers")}
        >
          <FaQuestionCircle className="card-icon" />
          <h3>Pre Q&A</h3>
          <p>Generate smart Q&A from your uploaded content.</p>
          <button className="card-btn">Start</button>
        </motion.div>

        {/* Repeat & Speak */}
        <motion.div
          className="learning-card button-card"
          whileHover={{ scale: 1.05 }}
          onClick={() => handleClick("Repeat & Speak")}
        >
          <FaMicrophoneAlt className="card-icon" />
          <h3>Repeat</h3>
          <p>Speak and explain what you learned — get feedback.</p>
          <button className="card-btn">Start</button>
        </motion.div>

        {/* Take the Test */}
        <motion.div
          className="learning-card button-card"
          whileHover={{ scale: 1.05 }}
          onClick={() => handleClick("Take the Test")}
        >
          <FaClipboardCheck className="card-icon" />
          <h3>Take the Q&A</h3>
          <p>Test your knowledge with AI-generated quizzes.</p>
          <button className="card-btn">Start</button>
        </motion.div>
      </div>
    </div>
  );
};

export default StartLearning;
