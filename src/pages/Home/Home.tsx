import React from 'react';
import { Header, ProjectGrid, Footer } from '../../components';
import { PROJECTS, SITE_CONFIG } from '../../constants/projects';
import type { BaseComponentProps } from '../../types';
import './Home.css';

interface HomeProps extends BaseComponentProps {}

const Home: React.FC<HomeProps> = ({ className = '', ...props }) => {
  const { title, subtitle, description } = SITE_CONFIG;

  return (
    <div className={`home-page ${className}`.trim()} {...props}>
      <Header 
        title={title}
        subtitle={subtitle}
        description={description}
      />
      
      <main className="main-content">
        <ProjectGrid 
          projects={PROJECTS}
          title="Projetos Disponíveis"
        />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;