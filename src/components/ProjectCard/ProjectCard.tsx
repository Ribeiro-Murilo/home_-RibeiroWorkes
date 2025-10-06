import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProjectCardProps } from '../../types';
import { PROJECT_ROUTES } from '../../types';
import './ProjectCard.css';

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  className = '' 
}) => {
  const navigate = useNavigate();
  
  const {
    id,
    icon,
    title,
    description,
    features
  } = project;

  const getProjectRoute = (projectId: number): string => {
    switch (projectId) {
      case 1:
        return PROJECT_ROUTES.nextcloud;
      case 2:
        return PROJECT_ROUTES.proxmox;
      case 3:
        return PROJECT_ROUTES.note;
      default:
        return PROJECT_ROUTES.home;
    }
  };

  const handleCardClick = () => {
    const route = getProjectRoute(id);
    navigate(route);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article 
      className={`project-card ${className}`.trim()}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Acessar ${title}`}
    >
      <div className="project-icon" aria-hidden="true">
        {icon}
      </div>
      
      <h3 className="project-title">{title}</h3>
      
      <p className="project-description">{description}</p>
      
      <ul className="project-features">
        {features.map((feature, index) => (
          <li key={`${title}-feature-${index}`}>
            {feature}
          </li>
        ))}
      </ul>
      
      <div className="project-link-wrapper">
        <span className="project-link">
          Ver detalhes
          <span className="link-arrow" aria-hidden="true">→</span>
        </span>
      </div>
    </article>
  );
};

export default ProjectCard;