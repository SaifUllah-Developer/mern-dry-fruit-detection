import React, { useState, useEffect } from "react";
import Logo from "../../images/food-logo.png";
import { FaSearch, FaBell } from "react-icons/fa";
import "./navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import Alert from "../seasonalAlerts/Alert";
import { useAuth } from "../../AuthContext";
import axios from "axios";

export default function Navbar() {
  const [alertOpen, setAlertOpen] = useState(false);
  const [seasonData, setSeasonData] = useState(null);
  const [hasAlert, setHasAlert] = useState(false);
  const [diseases, setDiseases] = useState([]);
  const [searchInput, setSearchInput] = useState();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Fetch alert status
    const fetchAlert = async () => {
      try {
        const res = await fetch(
          "http://localhost:3000/api/v1/seasons/alert/today"
        );
        const json = await res.json();
        if (json?.data) {
          setSeasonData(json.data);
          setHasAlert(true);
        }
      } catch (e) {
        console.error("Failed to fetch alert", e);
      }
    };

    // 🆕 Fetch diseases for dropdown
    const fetchDiseases = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/v1/health");
        const json = await res.json();
        setDiseases(json.data.healthInfo || []);
      } catch (e) {
        console.error("Failed to fetch health info", e);
      }
    };

    fetchAlert();
    fetchDiseases();
  }, []);

  const openSeasonAlert = () => {
    setAlertOpen(true);
    setHasAlert(false);
  };
  console.log(seasonData);

  // 🆕 When user selects a disease
  const handleDiseaseSelect = (e) => {
    const selectedId = e.target.value;
    if (selectedId) {
      navigate(`/healthinfo/${selectedId}`);
    }
  };

  const handleSearch = async (e) => {
    if (e.key === "Enter" && searchInput.trim()) {
      try {
        const words = searchInput.trim().toLowerCase().split(" ");
        const filters = {};

        words.forEach((word) => {
          if (!isNaN(word)) {
            filters.price = word;
          } else if (word.includes("trend")) {
            filters.trending = true;
          } else {
            filters.province = word;
          }
        });

        const res = await axios.get(
          "http://localhost:3000/api/v1/products/search",
          {
            params: filters,
          }
        );

        navigate("/search-result", {
          state: { results: res.data.data.products },
        });

        setSearchInput("");
      } catch (e) {
        alert("Search failed");
        console.error(e);
      }
    }
  };

  return (
    <>
      <div className="main-nav">
        <div className="logo-div">
          <img src={Logo} alt="logo" className="logo-img" />
        </div>
        <div className="text-div">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/upload">
            Upload
          </NavLink>
          <NavLink className="nav-link" to="/Feedback">
            Feedback
          </NavLink>
          <NavLink className="nav-link" to="/Aboutus">
            About Us
          </NavLink>

          {!user && (
            <>
              <NavLink className="nav-link" to="/signup">
                Sign up
              </NavLink>
              <NavLink className="nav-link" to="/signin">
                Sign in
              </NavLink>
            </>
          )}

          {user && (
            <NavLink className="nav-link" to="/profile">
              Profile
            </NavLink>
          )}

          {/* 🆕 Dropdown for health info */}
          <div className="nav-link dropdown">
            <select
              onChange={handleDiseaseSelect}
              className="health-dropdown"
              value=""
            >
              <option value="">Health Info</option>
              {diseases.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.diseaseName}
                </option>
              ))}
            </select>
          </div>

          {/* Notification Bell */}
          <div
            className="nav-link notification-wrapper"
            onClick={openSeasonAlert}
          >
            <FaBell className="bell-icon" />
            {hasAlert && <span className="notification-badge"></span>}
          </div>
        </div>

        <div className="input-search">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search (e.g. punjab 500 trending)"
            value={searchInput}
            className="search-input"
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      {/* Seasonal Alert Modal */}
      <Alert
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        seasonData={seasonData}
      />
    </>
  );
}
