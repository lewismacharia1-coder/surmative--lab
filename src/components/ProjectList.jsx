
import React from 'react';
import ProjectCard from './ProjectCard.jsx';

const ProjectList = ({ projects }) => {
  return (
    <div className="project-list-container">
      {projects.length > 0 ? (
        <div className="project-list">
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      ) : (
        <p>No projects found.</p>
      )}
    </div>
  );
};

export default ProjectList;