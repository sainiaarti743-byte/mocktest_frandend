import React, { useState } from 'react';
import Nav from '../main/Nav';
import Header from '../main/Header';

const LiveClassReport = () => {
  const [hasSearched, setHasSearched] = useState(false);
  const [formData, setFormData] = useState({ class: '', section: '' });


  const reportData = [
    { title: "Maths Online", date: "2026-01-27", duration: "45", teacher: "Nikita", status: "Finished" },
    { title: "Physics Lab", date: "2026-01-28", duration: "60", teacher: "Deepak Kalal", status: "Scheduled" },
  ];

  const handleSearch = () => {

    if (formData.class && formData.section) {
      setHasSearched(true);
    } else {
      alert("Please select both Class and Section");
    }
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <div className="container-fluid p-4 bg-light min-vh-100">

              <div className="card shadow-sm border-0 mb-4">
                <div className="card-header bg-white py-3">
                  <h6 className="m-0 fw-bold text-secondary">Select Criteria</h6>
                </div>
                <div className="card-body">
                  <div className="row align-items-end">
                    <div className="col-md-5">
                      <label className="form-label small fw-bold">Class <span className="text-danger">*</span></label>
                      <select
                        className="form-select form-select-sm"
                        onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                      >
                        <option value="">Select</option>
                        <option value="Class 1">Class 1</option>
                        <option value="Class 2">Class 2</option>
                      </select>
                    </div>
                    <div className="col-md-5">
                      <label className="form-label small fw-bold">Section <span className="text-danger">*</span></label>
                      <select
                        className="form-select form-select-sm"
                        onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                      >
                        <option value="">Select</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                      </select>
                    </div>
                    <div className="col-md-2 text-end">
                      <button
                        className="btn btn-sm px-4 text-white"
                        style={{ backgroundColor: '#a52a2a' }}
                        onClick={handleSearch}
                      >
                        Search
                      </button>
                    </div>
                  </div>
                </div>
              </div>


              <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3">
                  <h6 className="m-0 fw-bold text-secondary">Live Class Report</h6>
                </div>
                <div className="card-body">
                  {!hasSearched ? (

                    <div
                      className="alert border-0 text-center py-4"
                      style={{ backgroundColor: '#e9f2f9', color: '#5dade2' }}
                    >
                      No Record Found
                    </div>
                  ) : (
                    /* Data Table State */
                    <div className="table-responsive">
                      <table className="table table-striped table-hover small text-secondary">
                        <thead className="table-light">
                          <tr>
                            <th>Class Title</th>
                            <th>Date Time</th>
                            <th>Duration (Min)</th>
                            <th>Created By</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportData.map((item, index) => (
                            <tr key={index}>
                              <td>{item.title}</td>
                              <td>{item.date}</td>
                              <td>{item.duration}</td>
                              <td>{item.teacher}</td>
                              <td><span className="badge bg-success">{item.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveClassReport;