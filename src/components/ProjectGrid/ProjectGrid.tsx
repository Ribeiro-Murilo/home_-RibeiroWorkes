import React from 'react';
import ProjectCard from '../ProjectCard';
import type { Project, BaseComponentProps } from '../../types';
import './ProjectGrid.css';

interface ProjectGridProps extends BaseComponentProps {
  readonly projects: readonly Project[];
  readonly title?: string;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ 
  projects, 
  title = "Projetos Disponíveis",
  className = '',
  ...props 
}) => {
  if (projects.length === 0) {
    return (
      <section className={`projects-section ${className}`.trim()} {...props}>
        <div className="container">
          <h2 className="section-title">{title}</h2>
          <div className="empty-state">
            <p>Nenhum projeto disponível no momento.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`projects-section ${className}`.trim()} {...props}>
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard 
              key={`project-${project.id}`}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGrid;