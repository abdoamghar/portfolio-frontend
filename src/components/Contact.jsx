import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import API from '../api';

const Contact = () => {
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

  const p = profile || {
    contactEmail: 'ddghamid@gmail.com',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: '212600000000'
  };

  const contactItems = [
    {
      label: 'Email',
      value: p.contactEmail,
      link: `mailto:${p.contactEmail}`,
      icon: 'bi-envelope-at-fill',
      color: '#4f8ef7',
      bg: 'rgba(79, 142, 247, 0.15)'
    },
    {
      label: 'LinkedIn',
      value: 'Let\'s Connect',
      link: p.linkedinUrl,
      icon: 'bi-linkedin',
      color: '#0077b5',
      bg: 'rgba(0, 119, 181, 0.15)'
    },
    {
      label: 'WhatsApp',
      value: 'Direct Chat',
      link: p.whatsappUrl && p.whatsappUrl.startsWith('http') ? p.whatsappUrl : `https://wa.me/${p.whatsappUrl}`,
      icon: 'bi-whatsapp',
      color: '#25d366',
      bg: 'rgba(37, 211, 102, 0.15)'
    }
  ];

  return (
    <section id="contact" className="py-5" style={{ background: 'var(--app-bg)' }}>
      <Container className="py-5">
        <div className="text-center mb-5 fade-in">
          <h2 className="display-4 fw-bold text-white mb-3">Get In <span className="gradient-text">Touch</span></h2>
          <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, var(--app-primary), var(--app-accent))', margin: '0 auto' }} className="mb-4 rounded-pill"></div>
          <p className="text-secondary fs-5 mx-auto" style={{ maxWidth: '650px', lineHeight: '1.6' }}>
            Available for new opportunities and collaborations. Reach out through any of these platforms!
          </p>
        </div>

        <Row className="justify-content-center g-4">
          {contactItems.map((item, index) => (
            <Col lg={4} md={6} key={index} className="fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
              <a href={item.link} target="_blank" rel="noreferrer" className="text-decoration-none h-100 d-block">
                <Card className="h-100 glass-panel border-0 contact-card overflow-hidden">
                  <Card.Body className="p-5 text-center position-relative z-index-2">
                    <div 
                      className="contact-icon-wrapper mb-4 mx-auto d-flex align-items-center justify-content-center shadow-lg"
                      style={{ 
                        width: '85px', 
                        height: '85px', 
                        borderRadius: '24px', 
                        background: item.bg,
                        color: item.color,
                        fontSize: '2.5rem',
                        transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        border: `2px solid ${item.color}44`,
                      }}
                    >
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    
                    <h3 className="text-white fw-bold mb-2 h4">{item.label}</h3>
                    <p className="text-secondary small mb-0 fw-medium">{item.value}</p>
                    
                    <div className="mt-4 pt-3 border-top border-white-10">
                      <span className="text-primary small fw-bold text-uppercase">Send a message</span>
                    </div>
                  </Card.Body>
                </Card>
              </a>
            </Col>
          ))}
        </Row>
      </Container>

      <style>{`
        .contact-card {
          transition: all 0.4s ease;
          background: rgba(255, 255, 255, 0.04) !important;
          border: 1px solid rgba(255, 255, 255, 0.06) !important;
        }
        .contact-card:hover {
          transform: translateY(-12px);
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 30px 60px -20px rgba(0,0,0,0.6) !important;
        }
        .contact-card:hover .contact-icon-wrapper {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 20px 40px -10px var(--app-primary);
        }
        .border-white-10 {
          border-color: rgba(255, 255, 255, 0.08) !important;
        }
      `}</style>
    </section>
  );
};

export default Contact;
