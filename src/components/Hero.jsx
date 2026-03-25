import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import API from '../api';

const Hero = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/api/profile');
        setProfile(res.data);
      } catch (err) {
        console.error('No profile found yet.');
      }
    };
    fetchProfile();
  }, []);

  const defaultProfile = {
    name: 'Abdelhamid Amghar',
    title: 'Full Stack MERN Developer',
    bio: 'I am a passionate software developer specializing in building modern web applications using the MERN stack. I focus on clean code, intuitive user experiences, and robust backend architectures.',
    skills: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Bootstrap', 'JavaScript', 'REST APIs', 'Git'],
    githubUrl: '',
    linkedinUrl: '',
    contactEmail: ''
  };

  const p = profile || defaultProfile;
  const skillsArr = typeof p.skills === 'string' ? p.skills.split(',').map(s => s.trim()) : p.skills;

  return (
    <section id="hero" className="hero-section">
      {/* Animated floating blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Container className="hero-container">
        <Row className="align-items-center justify-content-between g-5">

          {/* LEFT — Text */}
          <Col lg={7} className="hero-text-col">
            <p className="hero-greeting">Hello, World 👋</p>
            <h1 className="hero-name">
              I'm <span className="gradient-text">{p.name}</span>
            </h1>
            <div className="hero-title-pill">
              <span className="dot"></span>
              <span>{p.title}</span>
            </div>
            <p className="hero-bio">{p.bio}</p>

            {/* Skill chips */}
            <div className="skills-wrap">
              {skillsArr && skillsArr.map(skill => (
                <span className="skill-chip" key={skill}>{skill}</span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="hero-ctas">
              <a href="#projects" className="btn-primary-cta">View My Work</a>
            </div>
          </Col>

          {/* RIGHT — Photo */}
          <Col lg={4} className="d-flex justify-content-center hero-photo-col">
            <div className="photo-frame">
              <div className="photo-glow"></div>
              <img src="/profile.png" alt={p.name} className="profile-photo" />
              {/* floating badge */}
              <div className="floating-badge badge-exp">
                <span className="badge-icon">🎓</span>
                <span className="badge-label">BA English Studies</span>
              </div>
              <div className="floating-badge badge-stack">
                <span className="badge-icon">⚡</span>
                <span className="badge-label">Full Stack Dev</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );

};

export default Hero;
