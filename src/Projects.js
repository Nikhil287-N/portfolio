import React from 'react';

function Projects() {
  const projectList = [
    {
      title: "Context-Aware Anime Chatbot",
      description: "Engineered an intelligent media discovery tool utilizing Natural Language Processing (NLP) and REST APIs. The chatbot processes user queries to provide highly contextual and personalized anime recommendations, demonstrating proficiency in API integration and language models.",
      githubLink: "https://github.com/nikhilnekkanti/anime-chatbot" 
    },
    {
      title: "Sugarcane Total Sugar Prediction Model",
      description: "Developed a predictive model to estimate the total sugar content in sugarcane based on raw sensor data. This project involved extensive data preprocessing and the application of machine learning regression algorithms to achieve accurate forecasting.",
      githubLink: "https://github.com/nikhilnekkanti/sugarcane-prediction"
    },
    {
      title: "Real Estate Value Forecaster",
      description: "Built a House Price Prediction model using Python and Pandas. By analyzing various property features and applying advanced regression techniques, the model successfully forecasts real estate values, showcasing strong data analysis and predictive modeling capabilities.",
      githubLink: "https://github.com/nikhilnekkanti/house-price-prediction"
    }
  ];

  return (
    <div className="page-container">
      <h2>Technical Projects</h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="github-btn">
              View Repository
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;