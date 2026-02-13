import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card, Row, Col, Form, Table } from 'react-bootstrap';
import { FaCopy, FaFileExcel, FaFileCsv, FaFilePdf, FaPrint, FaColumns } from 'react-icons/fa';
import Nav from '../main/Nav';
import Header from '../main/Header';

const ContantShareList = () => {
  return (

    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <Container fluid className="p-4 bg-light min-vh-100">
              <Card className="shadow-sm border-0 rounded-1">
                <Card.Header className="bg-white border-bottom py-3">
                  <h6 className="mb-0 text-muted fw-normal">Content Share List</h6>
                </Card.Header>

                <Card.Body className="p-4">

                  <Row className="mb-3 align-items-center">
                    <Col xs={4}>
                      <Form.Control
                        type="text"
                        placeholder="Search..."
                        className="border-0 border-bottom rounded-0 shadow-none ps-0 small"
                        style={{ fontSize: '14px', width: '200px' }}
                      />
                    </Col>
                    <Col xs={8} className="text-end">
                      <div className="d-flex justify-content-end align-items-center gap-3">
                        <div className="d-flex align-items-center gap-2">
                          <Form.Select size="sm" className="w-auto py-0 border-0 border-bottom rounded-0 small shadow-none">
                            <option>100</option>
                            <option>50</option>
                            <option>25</option>
                          </Form.Select>
                        </div>
                        <div className="d-flex gap-3 text-muted opacity-50 small">
                          <FaCopy cursor="pointer" title="Copy" />
                          <FaFileExcel cursor="pointer" title="Excel" />
                          <FaFileCsv cursor="pointer" title="CSV" />
                          <FaFilePdf cursor="pointer" title="PDF" />
                          <FaPrint cursor="pointer" title="Print" />
                          <FaColumns cursor="pointer" title="Columns" />
                        </div>
                      </div>
                    </Col>
                  </Row>


                  <div className="table-responsive">
                    <Table hover size="sm" className="mt-2 border-top">
                      <thead>
                        <tr className="small text-muted" style={{ fontSize: '13px' }}>
                          <th className="fw-semibold py-2">Title ▾</th>
                          <th className="fw-semibold">Send To ▾</th>
                          <th className="fw-semibold">Share Date ▾</th>
                          <th className="fw-semibold">Valid Upto ▾</th>
                          <th className="fw-semibold">Shared By ▾</th>
                          <th className="fw-semibold">Description ▾</th>
                          <th className="text-end pe-3 fw-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody>

                        <tr>
                          <td colSpan="7" className="text-center py-5">
                            <div className="text-danger opacity-50 mb-4 small">No data available in table</div>
                            <div className="d-flex justify-content-center">
                              <img
                                src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
                                alt="no-data-folder"
                                style={{ width: '100px', opacity: 0.15 }}
                              />
                            </div>
                            <div className="mt-4 small text-success fw-bold cursor-pointer opacity-75">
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
                      <button className="btn btn-sm btn-light p-0 px-2 border-0 shadow-none" disabled>&lt;</button>
                      <button className="btn btn-sm btn-light p-0 px-2 border-0 shadow-none" disabled>&gt;</button>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              <style>{`
        .bg-maroon { background-color: #a93226 !important; }
        .form-control:focus, .form-select:focus { border-color: #a93226; box-shadow: none; }
        .cursor-pointer { cursor: pointer; }
        .table thead th { background-color: #fcfcfc; border-bottom: 1px solid #dee2e6; }
      `}</style>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContantShareList;