import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Tabs, Tab, Table, Modal, Alert } from 'react-bootstrap';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [profile, setProfile] = useState({ name: '', title: '', bio: '', skills: '', contactEmail: '', linkedinUrl: '', githubUrl: '', whatsappUrl: '' });
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentProject, setCurrentProject] = useState({ title: '', description: '', techStack: '', githubLink: '', liveDemoLink: '', imageUrl: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();

  // Helper to get fresh auth headers
  const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  useEffect(() => {
    fetchProfile();
    fetchProjects();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get('/api/profile');
      if (res.data) {
        setProfile({ ...res.data, skills: res.data.skills.join(', ') });
      }
    } catch (err) {
      // Profile not found - user can create one
    }

  };

  const fetchProjects = async () => {
    try {
      const res = await API.get('/api/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileChange = e => setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const saveProfile = async e => {
    e.preventDefault();
    try {
      const payload = { ...profile, skills: profile.skills.split(',').map(s => s.trim()) };
      await API.post('/api/profile', payload, getAuthHeader());
      setMessage({ text: 'Profile saved successfully!', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (err) {
      setMessage({ text: 'Failed to save profile.', type: 'danger' });
    }
  };

  const handleProjectChange = e => setCurrentProject(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const openProjectModal = (project = null) => {
    if (project) {
      setCurrentProject({ ...project, techStack: project.techStack.join(', ') });
      setIsEditing(true);
      setImagePreview(project.imageUrl || null);
    } else {
      setCurrentProject({ title: '', description: '', techStack: '', githubLink: '', liveDemoLink: '', imageUrl: '' });
      setIsEditing(false);
      setImagePreview(null);
    }
    setImageFile(null);
    setShowModal(true);
  };

  const saveProject = async () => {
    try {
      let imageUrl = currentProject.imageUrl;

      // If a new file was selected, upload it first
      if (imageFile) {
        setUploading(true);
        const formData = new FormData();
        formData.append('image', imageFile);
        const uploadRes = await API.post('/api/upload', formData, {
          headers: { ...getAuthHeader().headers, 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = uploadRes.data.url;
        setUploading(false);
      }

      const payload = {
        ...currentProject,
        techStack: currentProject.techStack.split(',').map(s => s.trim()),
        imageUrl
      };

      if (isEditing) {
        await API.put(`/api/projects/${currentProject._id}`, payload, getAuthHeader());
      } else {
        await API.post('/api/projects', payload, getAuthHeader());
      }

      setShowModal(false);
      fetchProjects();
      setMessage({ text: 'Project saved!', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (err) {
      setUploading(false);
      console.error(err);
      setMessage({ text: 'Failed to save project.', type: 'danger' });
    }
  };

  const deleteProject = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await API.delete(`/api/projects/${id}`, getAuthHeader());
        fetchProjects();
        setMessage({ text: 'Project deleted successfully!', type: 'success' });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      } catch (err) {
        let errorMsg = 'Failed to delete project.';
        if (err.response) {
          errorMsg = err.response.data.msg || `Server error (${err.response.status})`;
        } else if (err.request) {
          errorMsg = 'Server not responding. Check your connection.';
        } else {
          errorMsg = err.message;
        }
        setMessage({ text: errorMsg, type: 'danger' });
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/admin');
  };

  return (
    <Container className="py-5 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-white">Admin Dashboard</h2>
        <div>
          <Button variant="outline-light" className="me-3" onClick={() => navigate('/')}>View Portfolio</Button>
          <Button variant="danger" onClick={logout}>Logout</Button>
        </div>
      </div>

      {message.text && <Alert variant={message.type}>{message.text}</Alert>}

      <Card className="glass-panel text-white p-3">
        <Tabs defaultActiveKey="profile" id="admin-tabs" className="mb-4">
          <Tab eventKey="profile" title="Profile Info">
            <Form onSubmit={saveProfile}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" name="name" value={profile.name} onChange={handleProfileChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Title (e.g., Full Stack MERN Developer)</Form.Label>
                    <Form.Control type="text" name="title" value={profile.title} onChange={handleProfileChange} required />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Bio</Form.Label>
                <Form.Control as="textarea" rows={3} name="bio" value={profile.bio} onChange={handleProfileChange} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Skills (Comma-separated)</Form.Label>
                <Form.Control type="text" name="skills" value={profile.skills} onChange={handleProfileChange} />
              </Form.Group>
              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="contactEmail" value={profile.contactEmail} onChange={handleProfileChange} />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>LinkedIn URL</Form.Label>
                    <Form.Control type="text" name="linkedinUrl" value={profile.linkedinUrl} onChange={handleProfileChange} />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group className="mb-3">
                    <Form.Label>GitHub URL</Form.Label>
                    <Form.Control type="text" name="githubUrl" value={profile.githubUrl} onChange={handleProfileChange} />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group className="mb-3">
                    <Form.Label>WhatsApp (URL or Number)</Form.Label>
                    <Form.Control type="text" name="whatsappUrl" value={profile.whatsappUrl} onChange={handleProfileChange} placeholder="e.g. https://wa.me/12345678" />
                  </Form.Group>
                </Col>
              </Row>

              <Button variant="primary" type="submit" className="mt-2">Save Profile</Button>
            </Form>
          </Tab>

          <Tab eventKey="projects" title="Projects Management">
            <Button variant="success" className="mb-3" onClick={() => openProjectModal()}>+ Add New Project</Button>
            <Table striped bordered hover variant="dark">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Tech Stack</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p._id}>
                    <td>
                      {p.imageUrl
                        ? <img src={p.imageUrl} alt={p.title} style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                        : <span className="text-muted">—</span>
                      }
                    </td>
                    <td>{p.title}</td>
                    <td>{p.techStack.join(', ')}</td>
                    <td>
                      <Button variant="info" size="sm" className="me-2" onClick={() => openProjectModal(p)}>Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => deleteProject(p._id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Tab>
        </Tabs>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} contentClassName="glass-panel text-white">
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? 'Edit Project' : 'Add Project'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" name="title" value={currentProject.title} onChange={handleProjectChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} name="description" value={currentProject.description} onChange={handleProjectChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Tech Stack (Comma-separated)</Form.Label>
              <Form.Control type="text" name="techStack" value={currentProject.techStack} onChange={handleProjectChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>GitHub Link</Form.Label>
              <Form.Control type="text" name="githubLink" value={currentProject.githubLink} onChange={handleProjectChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Live Demo Link</Form.Label>
              <Form.Control type="text" name="liveDemoLink" value={currentProject.liveDemoLink} onChange={handleProjectChange} />
            </Form.Group>

            {/* ── Image Upload ── */}
            <Form.Group className="mb-3">
              <Form.Label>Project Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="mb-2"
              />
              {imagePreview && (
                <div className="mt-2 text-center">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ maxWidth: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <p className="text-muted small mt-1">Image Preview</p>
                </div>
              )}
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={saveProject} disabled={uploading}>
            {uploading ? 'Uploading...' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;
