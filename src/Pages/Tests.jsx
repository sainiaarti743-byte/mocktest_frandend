import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./main/Header";
import Nav from "./main/Nav";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { fetchTest, createTest, updateTest, deleteTest } from '../config'

export default function Tests() {

  const [tests, setTests] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    subject: "",
    time: "",
    status: "active",
    totalMarks: "",
    questions: []
  });


  const fetchtestdata = async () => {
    try {
      const response = await fetchTest()
      const result = response.data;
      setTests(result)
      console.log('response test', result)

    } catch (err) {
      console.log('error', err)
      alert('error find', err)
    }
  }
  useEffect(() => {
    fetchtestdata();
  }, [])


  const openAdd = () => {
    setForm({ title: "", subject: "", time: "", status: "active", totalMarks: "" });
    setIsEdit(false);
    setShowModal(true);
  };

  const openEdit = (test) => {
    setForm(test);
    setEditId(test._id);
    setIsEdit(true);
    setShowModal(true);
  };


  const saveTest = async () => {
    try {
      if (isEdit) {
        const response = await updateTest(editId, {
          ...form,
          time: Number(form.time),
          totalMarks: Number(form.totalMarks)
        });
        console.log('response update', response);

      } else {
        const response = await createTest({
          ...form,
          time: Number(form.time),
          totalMarks: Number(form.totalMarks)
        });
        console.log('create data', response.data);
      }

      fetchtestdata();
      setShowModal(false);

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Error saving test");
    }
  };


  const deleteTest = async (id) => {
    if (!window.confirm("Delete this test?")) return;
    const response = await deleteTest(`${id}`)
    console.log('delete response', response)
    fetchtestdata();
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">
            <div className="container-fluid">

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4>Manage Tests</h4>
                <button className="btn btn-success" onClick={openAdd}>
                  <Plus size={18} /> Add Test
                </button>
              </div>

              <table className="table table-bordered shadow">
                <thead className="table-dark">
                  <tr>
                    <th>Test Name</th>
                    <th>Subject</th>
                    <th>Duration</th>
                    <th>Status</th>
                    <th width="200">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tests?.map((test) => (
                    <tr key={test._id}>
                      <td>{test.title}</td>
                      <td>{test.subject}</td>
                      <td>{test.time} min</td>
                      <td>
                        <span className={`badge ${test.status === "active" ? "bg-success" : "bg-secondary"}`}>
                          {test.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary me-2" onClick={() => openEdit(test)}>
                          <Edit size={16} />
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => deleteTest(test._id)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* MODAL */}
              {showModal && (
                <div className="modal d-block" style={{ background: "#000000aa" }}>
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5>{isEdit ? "Edit Test" : "Add Test"}</h5>
                        <button className="btn-close" onClick={() => setShowModal(false)}></button>
                      </div>

                      <div className="modal-body">
                        <input
                          className="form-control mb-2"
                          placeholder="Test Title"
                          value={form.title}
                          onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />

                        <input
                          className="form-control mb-2"
                          placeholder="Subject"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        />

                        <input
                          className="form-control mb-2"
                          placeholder="time"
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                        />
                        <input
                          type="number"
                          className="form-control mb-2"
                          placeholder="Total marks"
                          value={form.totalMarks}
                          onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
                        />

                        <select
                          className="form-control"
                          value={form.status}
                          onChange={(e) => setForm({ ...form, status: e.target.value })}
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>

                      <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                          Cancel
                        </button>
                        <button className="btn btn-primary" onClick={saveTest}>
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
