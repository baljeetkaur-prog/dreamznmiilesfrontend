import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminqueries.css";

export default function Visadocuments() {
  const [queries, setQueries] = useState([]);
  const [filteredQueries, setFilteredQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    sort: "newest",
  });

  const API = process.env.REACT_APP_APIURL;

  // Fetch visa queries
  const fetchVisaQueries = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/visa-queries`);
      if (res.data && Array.isArray(res.data)) {
        const data = res.data.reverse();
        setQueries(data);
        setFilteredQueries(data);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load visa queries");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisaQueries();
  }, []);

  // Handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Apply filters + sorting
  useEffect(() => {
    let filtered = [...queries];

    if (filters.name) {
      filtered = filtered.filter((q) =>
        q.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    if (filters.email) {
      filtered = filtered.filter((q) =>
        q.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }
    if (filters.phone) {
      filtered = filtered.filter((q) =>
        q.phone.toLowerCase().includes(filters.phone.toLowerCase())
      );
    }
    if (filters.date) {
      filtered = filtered.filter(
        (q) =>
          new Date(q.date).toLocaleDateString() ===
          new Date(filters.date).toLocaleDateString()
      );
    }

    filtered.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return filters.sort === "newest" ? dateB - dateA : dateA - dateB;
    });

    setFilteredQueries(filtered);
    setCurrentPage(1);
  }, [filters, queries]);

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentQueries = filteredQueries.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredQueries.length / itemsPerPage);

  const handlePageChange = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) setCurrentPage(pageNum);
  };

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">Visa Queries</h2>

            {/* Filters */}
            <div className="filter-container">
              <input
                type="text"
                name="name"
                placeholder="Filter by Name"
                value={filters.name}
                onChange={handleFilterChange}
              />
              <input
                type="text"
                name="email"
                placeholder="Filter by Email"
                value={filters.email}
                onChange={handleFilterChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Filter by Phone"
                value={filters.phone}
                onChange={handleFilterChange}
              />
              <input
                type="date"
                name="date"
                value={filters.date}
                onChange={handleFilterChange}
              />
              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
              >
                <option value="newest">Newest → Oldest</option>
                <option value="oldest">Oldest → Newest</option>
              </select>
            </div>

            {loading ? (
              <p>Loading visa queries...</p>
            ) : filteredQueries.length === 0 ? (
              <p>No visa queries found.</p>
            ) : (
              <>
                <div className="enquiry-table-wrapper">
                  <table className="enquiry-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Visa Type</th>
                        <th>Message</th>
                        <th>Documents</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                   <tbody>
  {currentQueries.map((q) => (
    <tr key={q._id}>
      <td>{q.name}</td>
      <td>{q.email}</td>
      <td>{q.phone}</td>
      <td>
        {q.visaType 
          ? q.visaType 
          : q.visaId 
            ? q.visaId.name 
            : "N/A"}
      </td>
      <td>{q.message}</td>
<td>
  {q.documents && q.documents.length > 0 ? (
    <span>{q.documents.length} document{q.documents.length > 1 ? "s" : ""} uploaded, check your inbox</span>
  ) : (
    <span>No Docs</span>
  )}
</td>
<td>{new Date(q.createdAt).toLocaleString()}</td>
    </tr>
  ))}
</tbody>

                  </table>
                </div>

                {/* Pagination */}
                <div className="pagination">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Prev
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handlePageChange(i + 1)}
                      className={currentPage === i + 1 ? "active" : ""}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
