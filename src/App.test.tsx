import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

test('renders App component without crashing', () => {
  renderWithRouter(<App />);
  // Just test that the app renders without errors
  expect(document.body).toBeInTheDocument();
});

test('renders Ribeiro Workes title in header', () => {
  renderWithRouter(<App />);
  const titleElement = screen.getByRole('heading', { level: 1, name: /Ribeiro Workes/i });
  expect(titleElement).toBeInTheDocument();
});

test('renders NextCloud project card', () => {
  renderWithRouter(<App />);
  const nextcloudElement = screen.getByRole('heading', { level: 3, name: /NextCloud/i });
  expect(nextcloudElement).toBeInTheDocument();
});

test('renders Proxmox project card', () => {
  renderWithRouter(<App />);
  const proxmoxElement = screen.getByRole('heading', { level: 3, name: /Proxmox/i });
  expect(proxmoxElement).toBeInTheDocument();
});

test('renders projects section title', () => {
  renderWithRouter(<App />);
  const sectionTitleElement = screen.getByRole('heading', { level: 2, name: /Projetos Disponíveis/i });
  expect(sectionTitleElement).toBeInTheDocument();
});
