import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import API from '../api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get('/api/projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Error fetching projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div id="projects" className="py-5 bg-dark">
        <Container className="py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </Container>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div id="projects" className="py-5 bg-dark">
        <Container className="py-5 text-center fade-in">
          <h2 className="display-5 fw-bold text-white mb-2">Portfolio</h2>
          <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--app-primary)', margin: '0 auto' }} className="mb-4"></div>
          <p className="text-secondary fs-5">Exciting projects coming soon. Check back later!</p>
        </Container>
      </div>
    );
  }

  return (
    <div id="projects" className="py-5 bg-dark">
      <Container className="py-5">
        <h2 className="display-5 fw-bold text-white mb-2 fade-in">Featured Projects</h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--app-primary)' }} className="mb-5 fade-in"></div>
        
        <Row className="g-4">
          {projects.map((project, index) => (
            <Col lg={4} md={6} key={project._id} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <Card className="h-100 bg-transparent border-0 project-card group hover-effect">
                {project.imageUrl && (
                  <div className="overflow-hidden rounded-top" style={{ height: '220px' }}>
                    <Card.Img 
                      variant="top" 
                      src={project.imageUrl} 
                      className="w-100 h-100 object-fit-cover transition-transform duration-300 transform hover-scale" 
                      style={{ transition: 'transform 0.5s ease', cursor: 'pointer' }}
                      onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  </div>
                )}
                <Card.Body className="glass-panel rounded-bottom p-4 d-flex flex-column">
                  <Card.Title className="fw-bold fs-4 mb-3 text-white">{project.title}</Card.Title>
                  <Card.Text className="text-secondary mb-4 flex-grow-1" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {project.description}
                  </Card.Text>
                  
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {project.techStack.map(tech => (
                      <Badge 
                        bg="transparent" 
                        key={tech} 
                        className="text-primary border border-primary px-2 py-1"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="d-flex gap-3 mt-auto">
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-white text-decoration-none small fw-bold hover-primary">
                        <i className="bi bi-github me-1"></i> Source Code
                      </a>
                    )}
                    {project.liveDemoLink && (
                      <a href={project.liveDemoLink} target="_blank" rel="noreferrer" className="text-white text-decoration-none small fw-bold hover-primary ms-auto">
                        Live Demo <i className="bi bi-arrow-right"></i>
                      </a>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Projects;
