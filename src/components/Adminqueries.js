import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminqueries.css";

export default function Adminqueries() {
  const [enquiries, setEnquiries] = useState([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // rows per page

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    sort: "newest" // "newest" or "oldest"
  });

  const API = process.env.REACT_APP_APIURL;

  // Fetch all enquiries
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(`${API}/api/query`);
      if (res.data && Array.isArray(res.data)) {
        const data = res.data.reverse(); // latest first
        setEnquiries(data);
        setFilteredEnquiries(data);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load enquiries");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // Handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Apply filters and sorting
  useEffect(() => {
    let filtered = [...enquiries];

    if (filters.name) {
      filtered = filtered.filter(q =>
        q.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    if (filters.email) {
      filtered = filtered.filter(q =>
        q.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }
    if (filters.phone) {
      filtered = filtered.filter(q =>
        q.phone.toLowerCase().includes(filters.phone.toLowerCase())
      );
    }
    if (filters.date) {
      filtered = filtered.filter(q =>
        new Date(q.date).toLocaleDateString() === new Date(filters.date).toLocaleDateString()
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return filters.sort === "newest" ? dateB - dateA : dateA - dateB;
    });

    setFilteredEnquiries(filtered);
    setCurrentPage(1); // Reset to first page after filtering
  }, [filters, enquiries]);

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentEnquiries = filteredEnquiries.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredEnquiries.length / itemsPerPage);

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
            <h2 className="package-form-title">Enquiries</h2>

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
              <p>Loading enquiries...</p>
            ) : filteredEnquiries.length === 0 ? (
              <p>No enquiries found.</p>
            ) : (
              <>
                <div className="enquiry-table-wrapper">
                  <table className="enquiry-table">
         <thead>
  <tr>
    <th>Name</th>
    <th>Email</th>
    <th>Phone</th>
    <th>Package</th>
    <th>Travel Dates</th>
    <th>Travelers</th>
    <th>Budget</th>
    <th>Message</th>
    <th>Date</th>
  </tr>
</thead>
<tbody>
  {currentEnquiries.map((q) => (
    <tr key={q._id}>
      <td>{q.name}</td>
      <td>{q.email}</td>
      <td>{q.phone}</td>
      <td>{q.package}</td>
      <td>
        {q.travelFrom && q.travelTo
          ? `${new Date(q.travelFrom).toLocaleDateString()} - ${new Date(q.travelTo).toLocaleDateString()}`
          : ""}
      </td>
    <td>
        {q.adults} {q.adults === 1 ? "Adult" : "Adults"}, {q.children} {q.children === 1 ? "Child" : "Children"}
      </td>
      <td>{q.budget}</td>
      <td>{q.message}</td>
      <td>{new Date(q.date).toLocaleString()}</td>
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
