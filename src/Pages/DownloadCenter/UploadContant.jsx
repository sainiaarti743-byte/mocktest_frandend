import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Container, Row, Col, Card, Form, Button, Modal, InputGroup
} from 'react-bootstrap';
import {
  FaSearch, FaUpload, FaThLarge, FaList, FaCloudUploadAlt, FaFileAlt
} from 'react-icons/fa';
import Nav from '../main/Nav';
import Header from '../main/Header';

const UploadContant = () => {
  const [showModal, setShowModal] = useState(false);

  return (

    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">
            <Container fluid className="p-4 bg-light min-vh-100">


              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="text-muted fw-normal mb-0">Content List</h5>
                <Button
                  variant="danger"
                  size="sm"
                  className="bg-maroon border-0 d-flex align-items-center px-3 shadow-sm"
                  onClick={() => setShowModal(true)}
                >
                  <FaUpload className="me-2" size={12} /> Upload
                </Button>
              </div>

              <Row className="mb-4">
                <Col md={10}>
                  <InputGroup size="sm" className="shadow-sm">
                    <Form.Control
                      placeholder="Search"
                      className="border-end-0 rounded-start shadow-none"
                    />
                    <InputGroup.Text className="bg-white border-start-0 text-muted">
                      <FaSearch size={12} />
                    </InputGroup.Text>
                  </InputGroup>
                </Col>
                <Col md={2} className="text-end">
                  <div className="btn-group shadow-sm">
                    <Button variant="white" className="border text-muted py-1 px-2"><FaList size={14} /></Button>
                    <Button variant="white" className="border text-muted py-1 px-2"><FaThLarge size={14} /></Button>
                  </div>
                </Col>
              </Row>

              <Row>

                <Col md={9}>
                  <div className="bg-light-blue border rounded p-3 text-primary mb-3 shadow-sm" style={{ backgroundColor: '#e7f1ff' }}>
                    No Record Found
                  </div>
                  <div className="d-flex gap-1">
                    <Button variant="white" size="sm" className="border text-muted px-2 py-0">«</Button>
                    <Button variant="white" size="sm" className="border text-muted px-2 py-0">Previous</Button>
                    <Button variant="white" size="sm" className="border text-muted px-2 py-0">Next</Button>
                    <Button variant="white" size="sm" className="border text-muted px-2 py-0">»</Button>
                  </div>
                </Col>


                <Col md={3}>
                  <Card className="shadow-sm border-0 rounded-1 overflow-hidden">
                    <div className="text-center p-5 bg-gray-light border-bottom">
                      <FaFileAlt size={80} className="text-muted opacity-50" />
                    </div>
                    <Card.Body className="p-3 bg-light">
                      <div className="d-flex justify-content-between small mb-2">
                        <span className="text-muted">Total Documents</span>
                        <span className="fw-bold">0</span>
                      </div>
                      <div className="d-flex justify-content-between small">
                        <span className="text-muted">Size</span>
                        <span className="fw-bold">0 bytes</span>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>


              <Modal show={showModal} onHide={() => setShowModal(false)} size="xl" centered>
                <Modal.Header closeButton className="bg-maroon text-white py-2">
                  <Modal.Title className="fs-6">Upload</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4">
                  <Form>
                    <Form.Group className="mb-4">
                      <Form.Label className="small fw-bold">Content Type <span className="text-danger">*</span></Form.Label>
                      <Form.Select size="sm" className="rounded-1 shadow-none border-secondary-subtle">
                        <option>Select</option>
                      </Form.Select>
                    </Form.Group>

                    <Row className="align-items-center">
                      <Col md={5}>
                        <Form.Label className="small fw-bold">Upload Your File</Form.Label>
                        <div className="border rounded p-4 text-center bg-white" style={{ borderStyle: 'dashed', cursor: 'pointer' }}>
                          <FaCloudUploadAlt size={24} className="text-muted mb-1" />
                          <div className="small text-muted" style={{ fontSize: '11px' }}>Drag and drop a file here or click</div>
                        </div>
                      </Col>

                      <Col md={2} className="text-center">
                        <div className="d-flex align-items-center justify-content-center h-100 mt-4">
                          <div className="border-bottom w-25"></div>
                          <span className="mx-2 text-muted small">or</span>
                          <div className="border-bottom w-25"></div>
                        </div>
                      </Col>

                      <Col md={5}>
                        <Form.Group>
                          <Form.Label className="small fw-bold">Upload Youtube Video Link</Form.Label>
                          <Form.Control type="text" size="sm" className="rounded-1 shadow-none border-secondary-subtle py-3" />
                        </Form.Group>
                      </Col>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer className="border-0 px-4 pb-4">
                  <Button variant="danger" className="bg-maroon border-0 px-4 py-1 rounded-1" onClick={() => setShowModal(false)}>
                    Save
                  </Button>
                </Modal.Footer>
              </Modal>

              <style>{`
        .bg-maroon { background-color: #a93226 !important; }
        .bg-gray-light { background: linear-gradient(to bottom, #f8f9fa, #e9ecef); }
        .bg-light-blue { border-left: 4px solid #007bff !important; }
        .form-control:focus, .form-select:focus { border-color: #a93226; box-shadow: none; }
      `}</style>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadContant;