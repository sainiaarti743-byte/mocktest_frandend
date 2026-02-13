import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { 
  Container, Row, Col, Card, Form, Button, Table 
} from 'react-bootstrap';
import { 
  FaCopy, FaFileExcel, FaFileCsv, FaFilePdf, FaPrint, 
  FaPencilAlt, FaTimes, FaVideo 
} from 'react-icons/fa';
import Nav from '../main/Nav';
import Header from '../main/Header';


const LiveClassess = () => {

  const liveClasses = [
    { id: 1, title: 'Mathematics - Algebra', class: 'Class 10', section: 'A', date: '03/21/2026', time: '10:00 AM' },
    { id: 2, title: 'Science - Newton Laws', class: 'Class 9', section: 'B', date: '03/22/2026', time: '11:30 AM' },
  ];

  return (

    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">

    <Container fluid className="p-3 bg-light min-vh-100">
      <Row className="g-3">
        
   
        <Col md={4}>
          <Card className="shadow-sm border-0 rounded-1">
            <Card.Header className="bg-white border-bottom py-2">
              <h6 className="mb-0 text-muted fw-normal">Add Live Class</h6>
            </Card.Header>
            <Card.Body className="p-3">
              <Form>
                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold text-muted mb-1">
                    Class <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select size="sm" className="rounded-1 border-secondary-subtle shadow-none">
                    <option>Select</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold text-muted mb-1">
                    Section <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select size="sm" className="rounded-1 border-secondary-subtle shadow-none">
                    <option>Select</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label className="small fw-bold text-muted mb-1">
                    Live Class Title <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control type="text" size="sm" className="rounded-1 border-secondary-subtle" />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-2">
                      <Form.Label className="small fw-bold text-muted mb-1">Date <span className="text-danger">*</span></Form.Label>
                      <Form.Control type="date" size="sm" className="rounded-1 border-secondary-subtle" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-2">
                      <Form.Label className="small fw-bold text-muted mb-1">Time <span className="text-danger">*</span></Form.Label>
                      <Form.Control type="time" size="sm" className="rounded-1 border-secondary-subtle" />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted mb-1">Description</Form.Label>
                  <Form.Control as="textarea" rows={3} className="rounded-1 border-secondary-subtle shadow-none" style={{resize: 'none'}} />
                </Form.Group>

                <div className="text-end">
                  <Button variant="danger" size="sm" className="bg-maroon border-0 px-4 py-1 rounded-1 shadow-sm">
                    Save
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

      
        <Col md={8}>
          <Card className="shadow-sm border-0 rounded-1">
            <Card.Header className="bg-white border-bottom py-2">
              <h6 className="mb-0 text-muted fw-normal">Live Class List</h6>
            </Card.Header>
            <Card.Body className="p-3">
              
              <Row className="mb-3 align-items-center">
                <Col xs={4}>
                  <Form.Control type="text" placeholder="Search..." className="border-0 border-bottom rounded-0 shadow-none ps-0 small w-75" />
                </Col>
                <Col xs={8} className="text-end">
                  <div className="d-flex justify-content-end align-items-center gap-3">
                    <Form.Select size="sm" className="w-auto py-0 border-0 border-bottom rounded-0 small shadow-none">
                      <option>100</option>
                    </Form.Select>
                    <div className="d-flex gap-2 text-muted opacity-50 small">
                      <FaCopy cursor="pointer" /> <FaFileExcel cursor="pointer" /> 
                      <FaFileCsv cursor="pointer" /> <FaFilePdf cursor="pointer" /> <FaPrint cursor="pointer" />
                    </div>
                  </div>
                </Col>
              </Row>

              <div className="table-responsive">
                <Table hover size="sm" className="align-middle border-top">
                  <thead>
                    <tr className="small text-muted" style={{ fontSize: '12px', backgroundColor: '#fcfcfc' }}>
                      <th className="fw-semibold py-2">Title ▾</th>
                      <th className="fw-semibold">Class ▾</th>
                      <th className="fw-semibold">Date & Time ▾</th>
                      <th className="text-end pe-3 fw-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: '12px' }}>
                    {liveClasses.map((item) => (
                      <tr key={item.id} className="border-bottom">
                        <td className="py-2">
                          <div className="fw-bold text-muted">{item.title}</div>
                        </td>
                        <td className="text-muted">{item.class} ({item.section})</td>
                        <td className="text-muted">{item.date} | {item.time}</td>
                        <td className="text-end pe-3">
                          <div className="d-flex justify-content-end gap-3 text-muted align-items-center">
                            <FaVideo className="text-success" cursor="pointer" title="Join Class" />
                            <FaPencilAlt cursor="pointer" size={11} title="Edit" />
                            <FaTimes cursor="pointer" size={13} title="Delete" className="text-dark" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              <div className="small text-muted mt-2">Records: 1 to {liveClasses.length} of {liveClasses.length}</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <style>{`
        .bg-maroon { background-color: #a93226 !important; }
        .form-control:focus, .form-select:focus { border-color: #a93226; box-shadow: none; }
        .table thead th { border-bottom: 1px solid #eee; }
        tr:hover { background-color: #f8f9fa !important; }
      `}</style>
    </Container>
    </div>
    </div>
    </div>
    </div>
  );
};

export default LiveClassess;