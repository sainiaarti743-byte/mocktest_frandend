import React, { useState } from "react";
import Header from "./main/Header";
import Nav from "./main/Nav";
import { Plus, Edit, Trash2, Upload } from "lucide-react";

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [form, setForm] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correct: "A",
  });

  // Open Add
  const openAdd = () => {
    setForm({
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correct: "A",
    });
    setIsEdit(false);
    setShowModal(true);
  };

  // Open Edit
  const openEdit = (q) => {
    setForm(q);
    setCurrentId(q.id);
    setIsEdit(true);
    setShowModal(true);
  };

  // Save Question
  const saveQuestion = () => {
    if (!form.question) return alert("Enter question");

    if (isEdit) {
      setQuestions(
        questions.map((q) => (q.id === currentId ? { ...form, id: currentId } : q))
      );
    } else {
      setQuestions([...questions, { ...form, id: Date.now() }]);
    }

    setShowModal(false);
  };

  // Delete
  const deleteQuestion = (id) => {
    if (window.confirm("Delete this question?")) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  // Upload JSON
  const uploadMockTest = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      setQuestions(data);
    };
    reader.readAsText(file);
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />
          <div className="content-wrapper py-4">
            <div className="container-fluid">

              <div className="d-flex justify-content-between mb-3">
                <h4>Mock Test Questions</h4>
                <div>
                  <label className="btn btn-info me-2">
                    <Upload size={16} /> Upload Mock Test
                    <input type="file" hidden onChange={uploadMockTest} />
                  </label>

                  <button className="btn btn-success" onClick={openAdd}>
                    <Plus size={16} /> Add Question
                  </button>
                </div>
              </div>

              {questions.map((q, i) => (
                <div key={q.id} className="card shadow mb-3 p-3">
                  <b>Q{i + 1}: {q.question}</b>
                  <ul>
                    <li className={q.correct === "A" ? "text-success" : ""}>
                      A) {q.optionA}
                    </li>
                    <li className={q.correct === "B" ? "text-success" : ""}>
                      B) {q.optionB}
                    </li>
                    <li className={q.correct === "C" ? "text-success" : ""}>
                      C) {q.optionC}
                    </li>
                    <li className={q.correct === "D" ? "text-success" : ""}>
                      D) {q.optionD}
                    </li>
                  </ul>

                  <div>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => openEdit(q)}>
                      <Edit size={14} />
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteQuestion(q.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Modal */}
              {showModal && (
                <div className="modal d-block" style={{ background: "#000000aa" }}>
                  <div className="modal-dialog">
                    <div className="modal-content">

                      <div className="modal-header">
                        <h5>{isEdit ? "Edit Question" : "Add Question"}</h5>
                        <button className="btn-close" onClick={() => setShowModal(false)}></button>
                      </div>

                      <div className="modal-body">
                        <input className="form-control mb-2" placeholder="Question" value={form.question}
                          onChange={(e) => setForm({ ...form, question: e.target.value })} />

                        <input className="form-control mb-2" placeholder="Option A" value={form.optionA}
                          onChange={(e) => setForm({ ...form, optionA: e.target.value })} />

                        <input className="form-control mb-2" placeholder="Option B" value={form.optionB}
                          onChange={(e) => setForm({ ...form, optionB: e.target.value })} />

                        <input className="form-control mb-2" placeholder="Option C" value={form.optionC}
                          onChange={(e) => setForm({ ...form, optionC: e.target.value })} />

                        <input className="form-control mb-2" placeholder="Option D" value={form.optionD}
                          onChange={(e) => setForm({ ...form, optionD: e.target.value })} />

                        <select className="form-control"
                          value={form.correct}
                          onChange={(e) => setForm({ ...form, correct: e.target.value })}>
                          <option value="A">Correct A</option>
                          <option value="B">Correct B</option>
                          <option value="C">Correct C</option>
                          <option value="D">Correct D</option>
                        </select>
                      </div>

                      <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                        <button className="btn btn-primary" onClick={saveQuestion}>Save</button>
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
