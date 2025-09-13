import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../../constants/projects';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

test('renders NextCloud project card with correct title', () => {
  const nextcloudProject = PROJECTS.find(p => p.id === 1);
  if (!nextcloudProject) throw new Error('NextCloud project not found');
  
  renderWithRouter(<ProjectCard project={nextcloudProject} />);
  
  const titleElement = screen.getByRole('heading', { level: 3, name: /NextCloud/i });
  expect(titleElement).toBeInTheDocument();
});

test('renders Proxmox project card with correct title', () => {
  const proxmoxProject = PROJECTS.find(p => p.id === 2);
  if (!proxmoxProject) throw new Error('Proxmox project not found');
  
  renderWithRouter(<ProjectCard project={proxmoxProject} />);
  
  const titleElement = screen.getByRole('heading', { level: 3, name: /Proxmox/i });
  expect(titleElement).toBeInTheDocument();
});

test('renders project features list', () => {
  const nextcloudProject = PROJECTS.find(p => p.id === 1);
  if (!nextcloudProject) throw new Error('NextCloud project not found');
  
  renderWithRouter(<ProjectCard project={nextcloudProject} />);
  
  expect(screen.getByText('Armazenamento seguro')).toBeInTheDocument();
  expect(screen.getByText('Sincronização multi-dispositivo')).toBeInTheDocument();
});

test('renders "Ver detalhes" button', () => {
  const nextcloudProject = PROJECTS.find(p => p.id === 1);
  if (!nextcloudProject) throw new Error('NextCloud project not found');
  
  renderWithRouter(<ProjectCard project={nextcloudProject} />);
  
  expect(screen.getByText('Ver detalhes')).toBeInTheDocument();
});