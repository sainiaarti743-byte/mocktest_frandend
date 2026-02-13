import React, { useEffect, useState } from "react";
import Header from "./main/Header";
import Nav from "./main/Nav";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import {
  Users,
  FileText,
  Activity,
  Trophy,
  Bell,
  CalendarDays,
} from "lucide-react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Home() {
  const [date, setDate] = useState(new Date());
  const [users, setUsers] = useState([]);
  const [tests, setTests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/user")
      .then(res => res.json())
      .then(data => setUsers(data));

    fetch("http://localhost:3000/api/mocktest")
      .then(res => res.json())
      .then(data => setTests(data));
  }, []);

  const barData = {
    labels: tests.map(t => t.subject),
    datasets: [
      {
        label: "Tests",
        data: tests.map(() => 1),
      },
    ],
  };

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Users",
        data: [20, 50, 90, 140, 200, users.length],
      },
    ],
  };

  const pieData = {
    labels: ["Attempted", "Not Attempted"],
    datasets: [
      {
        data: [70, 30],
      },
    ],
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">
            <div className="container-fluid">

              {/* Stats Cards */}
              <div className="row g-3 mb-4">
                {[
                  { icon: <FileText size={28} />, title: "Tests", value: tests.length },
                  { icon: <Users size={28} />, title: "Users", value: users.length },
                  { icon: <Activity size={28} />, title: "Active", value: 5 },
                  { icon: <Bell size={28} />, title: "New Today", value: 18 },
                ].map((item, i) => (
                  <div className="col-md-3" key={i}>
                    <div className="card shadow text-center p-3">
                      <div className="text-primary mb-2">{item.icon}</div>
                      <h6>{item.title}</h6>
                      <h3>{item.value}</h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card shadow p-3">
                    <h6>Exam Wise Tests</h6>
                    <Bar data={barData} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card shadow p-3">
                    <h6>User Growth</h6>
                    <Line data={lineData} />
                  </div>
                </div>

                {/* <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h6>Attempt Ratio</h6>
                    <Pie data={pieData} />
                  </div>
                </div> */}

                {/* <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h6 className="d-flex align-items-center gap-2">
                      <CalendarDays size={18} /> Test Calendar
                    </h6>
                    <Calendar value={date} onChange={setDate} />
                  </div>
                </div> */}

                {/* <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h6>Recent Activity</h6>
                    <ul className="list-group">
                      {tests.slice(0,3).map((t,i)=>(
                        <li key={i} className="list-group-item">
                          New test: {t.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div> */}

              </div>

              {/* Top Performers */}
              <div className="card shadow mt-4">
                <div className="card-body">
                  <h5 className="d-flex align-items-center gap-2">
                    <Trophy size={20} /> Top Performers
                  </h5>
                  <table className="table mt-3">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Name</th>
                        <th>Exam</th>
                        <th>Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>1</td><td>Rahul</td><td>SSC</td><td>95%</td></tr>
                      <tr><td>2</td><td>Pooja</td><td>Banking</td><td>92%</td></tr>
                      <tr><td>3</td><td>Aman</td><td>Railway</td><td>90%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
