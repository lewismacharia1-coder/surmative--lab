import React from 'react';

const ProjectCard = ({ project }) => (
  <div className="project-card">
    <h4>{project.title}</h4>
    <small>{project.category}</small>
    <p>{project.description}</p>
  </div>
);

export default ProjectCard;
