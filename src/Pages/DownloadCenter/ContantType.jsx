import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Container, Row, Col, Card, Form, Button, Table
} from 'react-bootstrap';
import {
  FaCopy, FaFileExcel, FaFileCsv, FaFilePdf, FaPrint
} from 'react-icons/fa';
import Nav from '../main/Nav';
import Header from '../main/Header';

const ContantType = () => {
  return (

    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <Container fluid className="p-4 bg-light min-vh-100">
              <Row className="g-4">


                <Col md={4}>
                  <Card className="shadow-sm border-0 rounded-1">
                    <Card.Header className="bg-white border-bottom py-3">
                      <h6 className="mb-0 text-muted fw-normal">Add Content Type</h6>
                    </Card.Header>
                    <Card.Body className="p-4">
                      <Form>
                        <Form.Group className="mb-4">
                          <Form.Label className="small fw-bold">Name <span className="text-danger">*</span></Form.Label>
                          <Form.Control
                            type="text"
                            size="sm"
                            className="rounded-1 border-secondary-subtle"
                          />
                        </Form.Group>

                        <Form.Group className="mb-4">
                          <Form.Label className="small fw-bold">Description</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={4}
                            className="rounded-1 border-secondary-subtle"
                            style={{ resize: 'none' }}
                          />
                        </Form.Group>

                        <div className="text-end">
                          <Button
                            variant="danger"
                            className="bg-maroon border-0 px-4 py-1 rounded-1 shadow-sm"
                          >
                            Save
                          </Button>
                        </div>
                      </Form>
                    </Card.Body>
                  </Card>
                </Col>


                <Col md={8}>
                  <Card className="shadow-sm border-0 rounded-1">
                    <Card.Header className="bg-white border-bottom py-3">
                      <h6 className="mb-0 text-muted fw-normal">Content Type List</h6>
                    </Card.Header>
                    <Card.Body className="p-4">


                      <Row className="mb-3 align-items-center">
                        <Col xs={4}>
                          <Form.Control
                            type="text"
                            placeholder="Search..."
                            className="border-0 border-bottom rounded-0 shadow-none ps-0 small"
                            style={{ fontSize: '14px' }}
                          />
                        </Col>
                        <Col xs={8} className="text-end">
                          <div className="d-flex justify-content-end align-items-center gap-3">
                            <Form.Select size="sm" className="w-auto py-0 border-0 border-bottom rounded-0 small shadow-none">
                              <option>100</option>
                            </Form.Select>
                            <div className="d-flex gap-3 text-muted opacity-50 small">
                              <FaCopy cursor="pointer" />
                              <FaFileExcel cursor="pointer" />
                              <FaFileCsv cursor="pointer" />
                              <FaFilePdf cursor="pointer" />
                              <FaPrint cursor="pointer" />
                            </div>
                          </div>
                        </Col>
                      </Row>

                      <div className="table-responsive">
                        <Table hover size="sm" className="mt-2">
                          <thead>
                            <tr className="small text-muted border-bottom" style={{ fontSize: '13px' }}>
                              <th className="fw-semibold py-2">Name ▾</th>
                              <th className="fw-semibold">Description ▾</th>
                              <th className="text-end pe-3 fw-semibold">Action</th>
                            </tr>
                          </thead>
                          <tbody>

                            <tr>
                              <td colSpan="3" className="text-center py-5">
                                <div className="text-danger opacity-50 mb-3 small">No data available in table</div>
                                <img
                                  src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
                                  alt="no-data"
                                  style={{ width: '70px', opacity: 0.15 }}
                                />
                                <div className="mt-3 small text-success fw-bold cursor-pointer opacity-75">
                                  <span className="me-2">⬅</span>
                                  Add new record or search with different criteria.
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </Table>
                      </div>


                      <div className="d-flex justify-content-between align-items-center mt-3 text-muted" style={{ fontSize: '12px' }}>
                        <div>Records: 0 to 0 of 0</div>
                        <div className="d-flex gap-1 align-items-center">
                          <button className="btn btn-sm btn-light p-0 px-2 border-0" disabled>&lt;</button>
                          <button className="btn btn-sm btn-light p-0 px-2 border-0" disabled>&gt;</button>
                        </div>
                      </div>

                    </Card.Body>
                  </Card>
                </Col>
              </Row>


              <style>{`
        .bg-maroon { background-color: #a93226 !important; }
        .form-control:focus { border-color: #a93226; box-shadow: none; }
        .cursor-pointer { cursor: pointer; }
        .table thead { background-color: #fcfcfc; }
      `}</style>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContantType;