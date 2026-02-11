import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUsers, FaBoxOpen, FaClipboardList, FaMoneyBillWave } from "react-icons/fa";
import CountUp from "react-countup";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import "./Admindashboard.css";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LabelList
} from "recharts";

export default function AdminDashboard() {
const [stats, setStats] = useState([
  { id: 1, key: "packages", title: "Total Packages", value: 0, icon: <FaBoxOpen />, colorClass: "bg-blue-light" },
  { id: 2, key: "hotels", title: "Total Hotels", value: 0, icon: <FaUsers />, colorClass: "bg-blue-dark" },
  { id: 3, key: "visas", title: "Total Visas", value: 0, icon: <FaClipboardList />, colorClass: "bg-purple" },
  { id: 4, key: "flights", title: "Total Flights", value: 0, icon: <FaMoneyBillWave />, colorClass: "bg-pink" }
]);


  const [recentAdmins, setRecentAdmins] = useState([]);
   const [enquiryData, setEnquiryData] = useState([]);
   const [recentEnquiries, setRecentEnquiries] = useState([]);
  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
  axios.get(`${API}/api/admin/stats`)
    .then((res) => {
      setStats(prev =>
        prev.map(stat => ({
          ...stat,
          value: res.data[stat.key] || 0
        }))
      );
    })
    .catch(err => console.error(err));

  axios.get(`${API}/api/admin/recent`)
    .then(res => setRecentAdmins(res.data))
    .catch(err => console.error(err));

  // ✅ Fetch monthly enquiries
axios.get(`${API}/api/query/monthly`)
  .then(res => {
    const apiData = res.data;

    // All 12 months (with short names for chart display)
    const months = [
      { full: "January", short: "Jan" },
      { full: "February", short: "Feb" },
      { full: "March", short: "Mar" },
      { full: "April", short: "Apr" },
      { full: "May", short: "May" },
      { full: "June", short: "Jun" },
      { full: "July", short: "Jul" },
      { full: "August", short: "Aug" },
      { full: "September", short: "Sep" },
      { full: "October", short: "Oct" },
      { full: "November", short: "Nov" },
      { full: "December", short: "Dec" }
    ];

    // Merge API data with default 0
  const fullData = months.map(({ full, short }) => {
  const found = apiData.find(d => d.month.toLowerCase().trim() === full.toLowerCase());
  return { month: short, enquiries: found ? found.enquiries : 0 };
});

    setEnquiryData(fullData);
  })
  .catch(err => console.error("Error fetching monthly enquiries:", err));


  axios.get(`${API}/api/query`)
  .then(res => {
    if (res.data && Array.isArray(res.data)) {
      setRecentEnquiries(res.data.slice(0, 10)); // latest 10
    }
  })
  .catch(err => console.error("Error fetching enquiries:", err));
}, [API]);


  return (
    <div className="adashboard-container">
      {/* Sidebar */}
      <Adminsidebar />

      {/* Main Content */}
      <div className="adashboard-main">
        <Adminnav />

        <div className="adashboard-content">
          {/* Welcome Section */}
          <div className="adashboard-welcome-section">
            <div className="adashboard-welcome-box">
              <h4>Welcome Admin</h4>
              <p>All systems are running smoothly!</p>
            </div>

            <div className="adashboard-welcome-body">
              {/* Left Image */}
              <div className="adashboard-welcome-image">
                <img src="/images/adminvector.jpg" alt="Dashboard" />
              </div>

              {/* Right Stats Cards */}
              <div className="adashboard-welcome-cards">
    {stats.map(s => (
  <motion.div
    key={s.id}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: s.id * 0.1 }}
    className={`adashboard-stat-card ${s.colorClass}`} // <-- added colorClass here
  >
    <div className="adashboard-stat-icon">{s.icon}</div>
    <div className="adashboard-stat-title">{s.title}</div>
    <h4 className="adashboard-stat-value" style={{color: '#fff'}}>
      <CountUp end={s.value} duration={1.6} separator="," />
    </h4>
  </motion.div>
))}

              </div>
            </div>
          </div>
          {/* Charts Section */}
{/* Charts Section */}
<div className="adashboard-charts">
  {/* Left: Enquiries per Month (Bar Chart) */}
  <div className="adashboard-chart-left">
    {/* ✅ Heading for Left Chart */}
    <div className="adashboard-chart-heading">
      <h5 style={{color:'#000'}}>Enquiries Overview</h5>
    </div>

<ResponsiveContainer width="100%" height={300}>
  <BarChart
    data={enquiryData}
    margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
  >
    <XAxis dataKey="month" axisLine={true} tickLine={false} />
    <YAxis hide={true} />
    <Tooltip cursor={false} />
    <Bar dataKey="enquiries" fill="#8884d8" radius={[6, 6, 0, 0]}>
      {/* ✅ Always show enquiry numbers on top of bars */}
      <LabelList dataKey="enquiries" position="top" style={{ fill: "#000" }} />
    </Bar>
  </BarChart>
</ResponsiveContainer>

  </div>

  {/* Right: Services Distribution (Pie Chart) */}
  <div className="adashboard-chart-right">
    {/* ✅ Heading for Right Chart */}
    <div className="adashboard-chart-heading">
      <h5 style={{color:'#000'}}>Services Breakdown</h5>
    </div>

    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={[
            { name: "Packages", value: stats[0]?.value || 0 },
            { name: "Hotels", value: stats[1]?.value || 0 },
            { name: "Visas", value: stats[2]?.value || 0 },
            { name: "Flights", value: stats[3]?.value || 0 },
          ]}
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          <Cell fill="#4C9AFF" />
          <Cell fill="#2F73B6" />
          <Cell fill="#9B5DE5" />
          <Cell fill="#F3797E" />
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>

{/* Analytics + Calendar Section */}
<div className="adashboard-analytics-calendar">
  {/* Left: Analytics / Funnel */}
  <div className="adashboard-analytics-left">
    <div className="adashboard-chart-heading">
      <h5 style={{ color: "#000" }}>Analytics Overview</h5>
    </div>
    <div className="adashboard-analytics-cards">
      <div className="adashboard-analytics-card">
        <h6>Total Queries</h6>
        <p>{recentEnquiries.length}</p>
      </div>
      <div className="adashboard-analytics-card">
        <h6>Unique Users</h6>
        <p>{[...new Set(recentEnquiries.map(q => q.email))].length}</p>
      </div>
      <div className="adashboard-analytics-card">
        <h6>Top User</h6>
        <p>
          {
            (() => {
              const userCounts = {};
              recentEnquiries.forEach(q => {
                userCounts[q.email] = (userCounts[q.email] || 0) + 1;
              });
              const topUser = Object.entries(userCounts).sort((a,b)=>b[1]-a[1])[0];
              return topUser ? `${topUser[0]} (${topUser[1]} queries)` : "N/A";
            })()
          }
        </p>
      </div>
    </div>
  </div>

  {/* Right: Calendar */}
  <div className="adashboard-calendar-right">
    <div className="adashboard-chart-heading">
      <h5 style={{ color: "#000" }}>Calendar</h5>
    </div>
    <Calendar value={new Date()} />
  </div>
</div>




          {/* Recent Admins Table */}
        <div className="adashboard-table-container">
    <div className="adashboard-chart-heading">
    <h5 style={{ color: "#000" }}>Recent Queries</h5>
  </div><br/>
  <div className="adashboard-table-scroll">
    <table className="adashboard-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Adults</th>
          <th>Children</th>
          <th>Message</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {recentEnquiries.length > 0 ? (
          recentEnquiries.map((q, idx) => (
            <tr key={idx}>
              <td>{q.name}</td>
              <td>{q.email}</td>
              <td>{q.phone}</td>
              <td>{q.adults}</td>
              <td>{q.children}</td>
              <td>{q.message}</td>
              <td>{new Date(q.date).toLocaleString()}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="adashboard-no-data">
              No enquiries found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>

          {/* Footer */}
          <footer className="adashboard-footer">
            © 2025 Dreamnmiiles Admin Panel — All rights reserved
          </footer>
        </div>
      </div>
    </div>
  );
}
