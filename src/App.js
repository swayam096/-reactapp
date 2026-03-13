import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div style={styles.container}>
      {!loggedIn ? (
        <div style={styles.card}>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="abc@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <input
              type="password"
              placeholder="****"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.loginBtn}>
              Login
            </button>
          </form>
        </div>
      ) : (
        <div style={styles.home}>
          <h2>Welcome Home 🎉</h2>
          <p>You are logged in as:</p>
          <b>{email}</b>
          <br /><br />
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#e5edf5",
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  loginBtn: {
    width: "100%",
    padding: "10px",
    background: "#1e73e8",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  home: {
    textAlign: "center",
  },

  logoutBtn: {
    padding: "8px 15px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default App;

