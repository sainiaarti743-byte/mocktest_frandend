import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Container, Row, Col, Card, Form, Button, Modal
} from 'react-bootstrap';
import { FaPlus, FaSearch } from 'react-icons/fa';
import Nav from '../main/Nav';
import Header from '../main/Header';

const VideoTutorial = () => {
  const [showModal, setShowModal] = useState(false);

  return (

    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">
            <Container fluid className="p-4 bg-light min-vh-100">


              <Card className="shadow-sm border-0 rounded-1 mb-4">
                <Card.Header className="bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
                  <h6 className="mb-0 text-muted fw-normal">Video Tutorial List</h6>
                  <Button
                    variant="danger"
                    size="sm"
                    className="bg-maroon border-0 d-flex align-items-center px-3"
                    onClick={() => setShowModal(true)}
                  >
                    Add <FaPlus className="ms-2" size={10} />
                  </Button>
                </Card.Header>

                <Card.Body className="p-4">

                  <Form className="mb-4">
                    <Row className="align-items-end g-3">
                      <Col md={3}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Class</Form.Label>
                          <Form.Select size="sm" className="rounded-1 border-secondary-subtle shadow-none">
                            <option>Class1</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={3}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Section</Form.Label>
                          <Form.Select size="sm" className="rounded-1 border-secondary-subtle shadow-none">
                            <option>A</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Search By Title</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Search By Title"
                            size="sm"
                            className="rounded-1 border-secondary-subtle shadow-none"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={2} className="text-end">
                        <Button
                          variant="danger"
                          size="sm"
                          className="bg-maroon border-0 px-4 w-100 shadow-sm"
                        >
                          <FaSearch className="me-2" size={12} /> Search
                        </Button>
                      </Col>
                    </Row>
                  </Form>


                  <Row>
                    <Col md={3}>
                      <Card className="border shadow-sm overflow-hidden h-100">
                        <div className="ratio ratio-16x9 border-bottom">
                          <img
                            src="https://via.placeholder.com/300x160/a93226/ffffff?text=Video+Thumbnail"
                            alt="tutorial"
                            className="object-fit-cover"
                          />
                        </div>
                        <Card.Footer className="bg-white py-2 text-center border-0">
                          <span className="small text-muted fw-bold">start eduction fast</span>
                        </Card.Footer>
                      </Card>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>


              <Modal show={showModal} onHide={() => setShowModal(false)} size="xl" centered>
                <Modal.Header closeButton className="bg-maroon text-white py-2">
                  <Modal.Title className="fs-6">Add Video Tutorial</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4">
                  <Form>
                    <Row className="mb-4">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Class <span className="text-danger">*</span></Form.Label>
                          <Form.Select size="sm" className="rounded-1 shadow-none border-secondary-subtle">
                            <option>Select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Section <span className="text-danger">*</span></Form.Label>
                          <Form.Control type="text" size="sm" className="rounded-1 shadow-none border-secondary-subtle" />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="mb-4">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Title <span className="text-danger">*</span></Form.Label>
                          <Form.Control type="text" size="sm" className="rounded-1 shadow-none border-secondary-subtle" />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted">Video Link <span className="text-danger">*</span></Form.Label>
                          <Form.Control type="text" size="sm" className="rounded-1 shadow-none border-secondary-subtle" />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-bold text-muted">Description</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={6}
                        className="rounded-1 shadow-none border-secondary-subtle"
                        style={{ resize: 'none' }}
                      />
                    </Form.Group>
                  </Form>
                </Modal.Body>
                <Modal.Footer className="border-0 px-4 pb-4 pt-0">
                  <Button
                    variant="danger"
                    className="bg-maroon border-0 px-4 py-1 rounded-1 shadow-sm"
                    onClick={() => setShowModal(false)}
                  >
                    Save
                  </Button>
                </Modal.Footer>
              </Modal>

              <style>{`
        .bg-maroon { background-color: #a93226 !important; }
        .form-control:focus, .form-select:focus { border-color: #a93226; box-shadow: none; }
        .btn-danger:hover { background-color: #8e2a20 !important; }
      `}</style>

            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTutorial;