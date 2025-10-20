function Projects() {
  const projects = [
    {
      title: 'Data Exploration Crime Patterns',
      category: 'Data Analysis & Visualization',
      link: 'https://github.com/nalaml/Data-Exploration-Crime-Patterns'
    },
    {
      title: 'Customer Segmentation using RFM Analysis',
      category: 'Machine Learning & Analytics',
      link: 'https://github.com/nalaml/Customer_Segmentation_using_RFM_Analysis'
    },
    {
      title: 'EEG Classification Model',
      category: 'Deep Learning & Signal Processing',
      link: 'https://github.com/nalaml/EEG_Classification_Model'
    },
    {
      title: 'Tumor Extraction from MRI Brain Image',
      category: 'Computer Vision & Medical Imaging',
      link: 'https://github.com/nalaml/Tumor_Extraction_from_MRI_Brain_Image'
    },
    {
      title: 'Electric Vehicles Data Insight',
      category: 'Data Analytics & Visualization',
      link: 'https://github.com/nalaml/Electric_Vehicles_Data_Insight'
    },
    {
      title: 'Diabetes Prediction ML Project',
      category: 'Machine Learning & Healthcare',
      link: 'https://github.com/nalaml/Diabetes_Prediction_ML_Project'
    }
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <a 
              key={index} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-card"
            >
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              <span className="project-link-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
