import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminqueries.css";

export default function Admincontactqueries() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    sort: "newest" // "newest" or "oldest"
  });

  const API = process.env.REACT_APP_APIURL;

  // Fetch all contact queries
  const fetchContacts = async () => {
    try {
      const res = await axios.get(`${API}/admin/contacts`);
      if (res.data && Array.isArray(res.data)) {
        const data = res.data.reverse(); // latest first
        setContacts(data);
        setFilteredContacts(data);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load contact queries");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...contacts];

    if (filters.name) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    if (filters.email) {
      filtered = filtered.filter(c =>
        c.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }
    if (filters.phone) {
      filtered = filtered.filter(c =>
        c.phone.toLowerCase().includes(filters.phone.toLowerCase())
      );
    }
    if (filters.date) {
      filtered = filtered.filter(c =>
        new Date(c.date).toLocaleDateString() === new Date(filters.date).toLocaleDateString()
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return filters.sort === "newest" ? dateB - dateA : dateA - dateB;
    });

    setFilteredContacts(filtered);
    setCurrentPage(1);
  }, [filters, contacts]);

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentContacts = filteredContacts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredContacts.length / itemsPerPage);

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
            <h2 className="package-form-title">Contact Queries</h2>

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
              <select name="sort" value={filters.sort} onChange={handleFilterChange}>
                <option value="newest">Newest → Oldest</option>
                <option value="oldest">Oldest → Newest</option>
              </select>
            </div>

            {loading ? (
              <p>Loading contact queries...</p>
            ) : filteredContacts.length === 0 ? (
              <p>No contact queries found.</p>
            ) : (
              <>
                <div className="enquiry-table-wrapper">
                  <table className="enquiry-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Message</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentContacts.map(c => (
                        <tr key={c._id}>
                          <td>{c.name}</td>
                          <td>{c.email}</td>
                          <td>{c.phone}</td>
                          <td>{c.message}</td>
                          <td>{new Date(c.date).toLocaleString()}</td>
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
