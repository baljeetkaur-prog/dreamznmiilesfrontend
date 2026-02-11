import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminpackageupdate.css";

export default function Adminactivitiesupdate() {
  const [activities, setActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null); // For modal
  const API = process.env.REACT_APP_APIURL;

  // Fetch all activities
  const fetchActivities = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/activities`);
      setActivities(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch activities");
    }
  };

  // Delete activity
  const deleteActivity = async (id) => {
    if (!window.confirm("Are you sure you want to delete this activity?")) return;
    try {
      const res = await axios.delete(`${API}/api/admin/activities/${id}`);
      if (res.data.success) {
        toast.success("Activity deleted successfully");
        setActivities((prev) => prev.filter((activity) => activity._id !== id));
      } else {
        toast.error(res.data.message || "Failed to delete activity");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error occurred while deleting activity");
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // Close modal
  const closeModal = () => setSelectedActivity(null);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <h2 className="package-form-title">Update Activities</h2>

          {activities.length === 0 ? (
            <p style={{ color: "#000" }}>No activities found.</p>
          ) : (
            <div className="aupdate-package-list">
              {activities.map((activity) => (
                <div className="aupdate-package-card" key={activity._id}>
                  {activity.images?.[0] && (
                    <img
                      src={activity.images[0]}
                      alt={activity.title}
                      className="aupdate-package-thumbnail"
                    />
                  )}
                  <div className="aupdate-package-info">
                    <h3>{activity.title}</h3>
                    <p><strong>Type:</strong> {activity.type}</p>
                    <p><strong>Price:</strong> {activity.price}</p>
                    <div className="aupdate-card-buttons">
                      <Link
                        to={`/adminactivities/${activity._id}`}
                        className="aupdate-btn-update-package"
                      >
                        Update
                      </Link>

                      <button
                        className="aupdate-btn-readmore"
                        onClick={() => setSelectedActivity(activity)}
                      >
                        + Read More
                      </button>

                      <button
                        className="aupdate-btn-delete-package"
                        onClick={() => deleteActivity(activity._id)}
                      >
                        - Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Modal */}
          {selectedActivity && (
            <div className="aupdate-overlay" onClick={closeModal}>
              <div className="aupdate-modal" onClick={(e) => e.stopPropagation()}>
                <button className="aupdate-close" onClick={closeModal}>
                  &times;
                </button>

                {/* Activity Images */}
                {selectedActivity.images?.length > 0 && (
                  <div className="aupdate-section">
                    <h4>Images:</h4>
                    <div className="aupdate-activity-images">
                      {selectedActivity.images.map((img, i) => (
                        <img src={img} alt={selectedActivity.title + i} key={i} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Activity Details */}
                <div className="aupdate-content">
                  <h2>{selectedActivity.title}</h2>
                  <p><strong>Type:</strong> {selectedActivity.type}</p>
                  <p><strong>Description:</strong> {selectedActivity.description}</p>
                  <p><strong>Price:</strong> {selectedActivity.price}</p>

                  {selectedActivity.schedules?.length > 0 && (
                    <div className="aupdate-section">
                      <h4 style={{ color: "#333" }}>Schedules:</h4>
                      <ul>
                        {selectedActivity.schedules.map((schedule, i) => (
                          <li key={i}>{schedule}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
