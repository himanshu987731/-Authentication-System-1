import React, { useState } from "react";

const LoginForm = () => {
  // -----------------------------
  // 1️⃣ Define State
  // -----------------------------
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  // -----------------------------
  // 2️⃣ Handle Input Changes
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // -----------------------------
  // 3️⃣ Handle Form Submission
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.username || !formData.password) {
      setError("⚠️ Both fields are required!");
      return;
    }

    setError("");
    console.log("✅ Username:", formData.username);
    console.log("✅ Password:", formData.password);

    // You can later replace this with an API call
    alert("Login details logged in console!");
  };

  // -----------------------------
  // 4️⃣ JSX UI
  // -----------------------------
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        {error && <p style={styles.error}>{error}</p>}
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
};

// -----------------------------
// 5️⃣ Inline Styles (Simple CSS)
// -----------------------------
const styles = {
  container: {
    width: "320px",
    margin: "80px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    backgroundColor: "#007BFF",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "0.9em",
  },
};

export default LoginForm;
