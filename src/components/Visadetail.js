import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Hoteldetail.css"; // keep all CSS intact
import { toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";

const Visadetail = () => {
  const { id } = useParams();
  const [visa, setVisa] = useState(null);
   const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [uploading, setUploading] = useState({});
  const [formStatus, setFormStatus] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const overviewRef = useRef(null);
  const documentsRef = useRef(null);
  const infoRef = useRef(null);
  const API = process.env.REACT_APP_APIURL;
  const limit = 5;

  useEffect(() => {
    const fetchVisa = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/visas/${id}`);
        setVisa(res.data.visa);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch visa details.");
      } finally {
        setLoading(false);
      }
    };
    fetchVisa();
  }, [id]);

if (loading)
  return (
    <div className="visa-loader-wrapper">
      <div className="visa-loader"></div>
    </div>
  );
  if (error) return <p>{error}</p>;
  if (!visa) return <p>Visa not found</p>;

  const images = visa.images?.length ? visa.images : [visa.image];

  const prevImage = () =>
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () =>
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  const scrollToSection = (ref) => {
    if (!ref.current) return;
    const offsetPosition = ref.current.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((fd) => ({ ...fd, [name]: value }));
  };

  const handleFileChange = (doc, file) => {
    if (!file) return;
    setUploadedFiles((prev) => ({ ...prev, [doc]: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const missingDocs = visa.requiredDocuments?.filter((doc) => !uploadedFiles[doc]);
    if (missingDocs?.length > 0) {
      toast.error(`Please upload: ${missingDocs.join(", ")}`);
      return;
    }

    try {
       setSubmitting(true);
      const form = new FormData();
      form.append("visaId", visa._id);
      form.append("name", formData.name);
      form.append("email", formData.email);
      form.append("phone", formData.phone);
      form.append("message", formData.message);

      // attach all required docs
   Object.entries(uploadedFiles).forEach(([fieldName, file]) => {
  form.append("documents", file);           // file itself
  form.append("documentFields", fieldName); // field name
});

      await axios.post(`${API}/api/submit-documents`, form, {
        headers: { "Content-Type": "multipart/form-data" }
      });

       toast.success("Your documents and query have been sent successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setUploadedFiles({});
       setFileInputKey(Date.now());
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit. Please try again.");
    }
    finally {
    setSubmitting(false); // 🔹 revert button text
  }
  };

  return (
    <>
      <div className="hotel-detail-page full-width">
        <main className="hotel-detail-main">
          {/* BREADCRUMB */}
          <nav aria-label="breadcrumb" className="dd-breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/visa">Visa</Link></li>
              <li aria-current="page">{visa.name}</li>
            </ol>
          </nav>

          {/* TITLE */}
          <h2 className="dd-destination-name">{visa.name}</h2>

          {/* SELLER INFO */}
          <div className="dd-seller-price-bar">
            <div className="seller-info">
              <p className="dd-seller-price">Provider: Dreamznmiiles</p>
              <small className="seller-note">
                You can now directly enquire about this visa service.
              </small>
            </div>
            <div className="price-days-buttons">
              <div className="price-days">
                <span className="price">Processing Time: {visa.processingTime}</span>
                <span className="days">Validity: {visa.validity}</span>
              </div>
              <div className="buttons">
                <Link to="/contact"><button className="btn contact">Contact Us</button></Link>
                <button className="btn enquire">Enquire Now</button>
              </div>
            </div>
          </div>

          {/* IMAGE GALLERY */}
          <div className="hotel-gallery">
            <div className="main-image-wrapper">
              <img
                src={images[currentImgIndex]}
                alt={`${visa.name} image ${currentImgIndex + 1}`}
                className="hotel-main-image"
              />
              {images.length > 1 && (
                <>
                  <button
                    className="dd-carousel-btn dd-carousel-btn-left"
                    onClick={prevImage}
                  >‹</button>
                  <button
                    className="dd-carousel-btn dd-carousel-btn-right"
                    onClick={nextImage}
                  >›</button>
                </>
              )}
            </div>
            <div className="dd-carousel-info">
              Image {currentImgIndex + 1} of {images.length} &nbsp;|&nbsp; {visa.name}
            </div>
            <div className="dd-carousel-thumbnails">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`dd-carousel-thumb ${idx === currentImgIndex ? "active" : ""}`}
                  onClick={() => setCurrentImgIndex(idx)}
                  draggable={false}
                />
              ))}
            </div>
          </div>

          {/* HEADER INFO */}
          <div className="hotel-header-info">
            <h2 className="hotel-title">{visa.name}</h2>
            <div className="hotel-meta">
              <span className="hotel-location">Country: {visa.country}</span>
              <span className="hotel-price">Visa Type: {visa.visaType}</span>
            </div>
          </div>

          {/* SCROLL TABS */}
          <div className="dd-tabs">
            {[
              { id: "overview", label: "Overview", ref: overviewRef },
              { id: "documents", label: "Documents", ref: documentsRef },
              { id: "info", label: "Visa Info", ref: infoRef }
            ].map(({ id, label, ref }) => (
              <button
                key={id}
                className={`dd-tab-btn ${activeTab === id ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(id);
                  scrollToSection(ref);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* SECTIONS */}
          <div className="hotel-section" ref={overviewRef}>
            <h2 className="hotelhead">Overview</h2>
            <p className="hotelp">{visa.overview || "No overview available."}</p>
          </div>

          <div className="dd-incl-excl-container">
            <section ref={documentsRef} id="documents" className="dd-tab-section dd-amenities">
              <h2 className="hotelhead">Required Documents</h2>
              {visa.requiredDocuments?.length > 0 ? (
                <ul className="dd-list dd-amenities-list">
                  {visa.requiredDocuments.map((doc, idx) => (
                    <li key={idx}><span className="dd-icon"></span> {doc}</li>
                  ))}
                </ul>
              ) : <p>No documents listed.</p>}
            </section>
          </div>

          <div className="dd-incl-excl-container">
            <section ref={infoRef} id="info" className="dd-tab-section dd-amenities">
              <h2 className="hotelhead">Visa Information</h2>
              <ul className="dd-list dd-amenities-list">
                {[
                  { label: "Type", value: visa.visaType },
                  { label: "Validity", value: visa.validity },
                  { label: "Processing Time", value: visa.processingTime },
                  { label: "Mode", value: visa.visaMode },
                  { label: "Country", value: visa.country }
                ].slice(0, showMoreInfo ? undefined : limit)
                  .map((item, idx) => (
                  <li key={idx}>
                    <span className="dd-icon"></span> 
                    <strong>{item.label}:</strong> {item.value}
                  </li>
                ))}
              </ul>
              {5 > limit && (
                <button
                  className="toggle-btn"
                  onClick={() => setShowMoreInfo(!showMoreInfo)}
                >
                  {showMoreInfo ? "- Less" : `+ More (${5 - limit})`}
                </button>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* ENQUIRY FORM */}
<div className="hotel-enquiry-form-wrapper">
        <div className="hotel-enquiry-form">
          <h2 className="visaquery-title" style={{ textAlign: "center", fontWeight: "bold" }}>
            Submit Your Visa Documents & Query
          </h2>
          <p className="query-subtext">
            Upload the required documents and send your query to our team.
          </p>

          {formStatus && <p className="form-status">{formStatus}</p>}

          <form className="visaquery-form" onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            {visa.requiredDocuments?.map((doc, idx) => (
              <div className="form-row" key={idx}>
                <label className="file-label">
                  {doc}
               <input
  key={fileInputKey}  // 🔹 forces reset after submit
  type="file"
  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
  onChange={(e) => handleFileChange(doc, e.target.files[0])}
/>
                  {uploadedFiles[doc] && (
                    <span style={{ marginLeft: "10px", color: "green" }}>Uploaded!</span>
                  )}
                </label>
              </div>
            ))}

            <div className="input-wrapper textarea-wrapper">
              <textarea
                name="message"
                placeholder="Your message or query..."
                value={formData.message}
                onChange={handleInputChange}
              />
            </div>

         <button type="submit" className="btn submit-btn" disabled={submitting}>
  {submitting ? "Submitting..." : "Submit Visa Documents"}
</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Visadetail;
