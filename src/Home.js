import React from 'react';
// The import now correctly points to your .jpeg file
import myPhoto from './profile.jpeg'; 

function Home() {
  return (
    <div className="page-container">
      <h1>Nikhil Nekkanti</h1>
      
      <div className="profile-section">
        {/* The imported image is used here */}
        <img src={myPhoto} alt="Nikhil Nekkanti" className="profile-pic" />
      </div>

      <div className="content-section">
        <h2>About Me</h2>
        <p>
          I am an Artificial Intelligence student currently pursuing my B.Tech at Mahindra University. Alongside my academic focus on machine learning and data science, I have professional experience serving as a Gemini Student Ambassador and working as an Operations and Marketing Coordinator at SriRajeswari Realty. Outside of my professional and academic pursuits, I am deeply involved in competitive pickleball, tennis, and endurance athletics, which have helped me develop strong discipline and leadership skills.
        </p>

        <h2>Professional & Academic Focus</h2>
        <p>
          My technical focus lies in leveraging data science libraries, predictive modeling, and natural language processing to build intelligent, context-aware tools. I am passionate about utilizing advanced regression techniques and API integrations to solve real-world problems.
        </p>

        <h2>Personal Details</h2>
        <ul>
          <li><strong>Name:</strong> Nikhil Nekkanti</li>
          <li><strong>Phone Number:</strong> +91 7997145777</li>
          <li><strong>Personal Email:</strong> nikhilnekkanti@gmail.com</li>
          <li><strong>College Email:</strong> [Insert College Email Here]</li>
        </ul>

        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <ul>
            <li><strong>Languages:</strong> Python, Java, SQL</li>
            <li><strong>Libraries & Frameworks:</strong> Pandas, Scikit-learn, React Router</li>
            <li><strong>Core Competencies:</strong> Machine Learning, NLP, Data Preprocessing</li>
            <li><strong>Tools & Integrations:</strong> REST APIs, Predictive Modeling</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;