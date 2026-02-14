import React, { useEffect, useState } from "react";
import { Row, Col, Card, Alert, Spinner } from "react-bootstrap";
import api from "../api"; // your axios instance
import {
  FaUsers,
  FaStore,
  FaBoxOpen,
  FaCity,
  FaMapMarkedAlt,
  FaCommentDots,
  FaEnvelope,
  FaCalendarAlt,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function DashboardHome() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/stats/overview");
        setStats(res.data.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data");
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const COLORS = [
    "#007bff",
    "#28a745",
    "#ffc107",
    "#dc3545",
    "#6f42c1",
    "#20c997",
    "#fd7e14",
    "#17a2b8",
  ];

  const chartData = [
    { name: "Users", value: stats.totalUsers },
    { name: "Shops", value: stats.totalShops },
    { name: "Products", value: stats.totalProducts },
    { name: "Cities", value: stats.totalCities },
    { name: "Provinces", value: stats.totalProvinces },
    { name: "Feedback", value: stats.totalFeedback },
    { name: "Contacts", value: stats.totalContacts },
    { name: "Seasons", value: stats.totalSeasons },
  ].filter((item) => item.value);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading dashboard data...</p>
      </div>
    );
  }

  if (error)
    return (
      <Alert variant="danger" className="m-4 text-center">
        {error}
      </Alert>
    );

  const cardItems = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      color: "linear-gradient(135deg, #007bff, #00c6ff)",
      icon: <FaUsers size={30} />,
    },
    {
      title: "Total Shops",
      value: stats.totalShops,
      color: "linear-gradient(135deg, #ff7e5f, #feb47b)",
      icon: <FaStore size={30} />,
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      color: "linear-gradient(135deg, #11998e, #38ef7d)",
      icon: <FaBoxOpen size={30} />,
    },
    {
      title: "Total Cities",
      value: stats.totalCities,
      color: "linear-gradient(135deg, #f7971e, #ffd200)",
      icon: <FaCity size={30} />,
    },
    {
      title: "Total Provinces",
      value: stats.totalProvinces,
      color: "linear-gradient(135deg, #654ea3, #eaafc8)",
      icon: <FaMapMarkedAlt size={30} />,
    },
    {
      title: "Total Feedback",
      value: stats.totalFeedback,
      color: "linear-gradient(135deg, #20c997, #5ee7df)",
      icon: <FaCommentDots size={30} />,
    },
    {
      title: "Total Contacts",
      value: stats.totalContacts,
      color: "linear-gradient(135deg, #f85032, #e73827)",
      icon: <FaEnvelope size={30} />,
    },
    {
      title: "Total Seasons",
      value: stats.totalSeasons,
      color: "linear-gradient(135deg, #2980b9, #6dd5fa)",
      icon: <FaCalendarAlt size={30} />,
    },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-2">Dashboard Overview</h2>
      <p className="text-center text-muted mb-4">
        Here’s a quick overview of your system stats.
      </p>

      {/* Dashboard Stat Cards */}
      <Row className="g-4">
        {cardItems.map((item, index) => (
          <Col md={3} key={index}>
            <Card
              className="text-center shadow-sm border-0 dashboard-card"
              style={{
                background: item.color,
                color: "white",
                borderRadius: "15px",
              }}
            >
              <Card.Body>
                <div className="mb-2">{item.icon}</div>
                <Card.Title style={{ fontWeight: "bold" }}>
                  {item.title}
                </Card.Title>
                <Card.Text style={{ fontSize: "1.7rem", fontWeight: "bold" }}>
                  {item.value || 0}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Chart Section */}
      <Card className="shadow-sm mt-5">
        <Card.Body>
          <h5 className="text-center mb-4">📊 System Overview</h5>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card.Body>
      </Card>
      <style>{`
        .dashboard-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .dashboard-card:hover {
          transform: translateY(-6px);
          box-shadow: 0px 8px 15px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
}
