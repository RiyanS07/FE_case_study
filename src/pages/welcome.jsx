import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { getUsers } from "../services/api";

function Welcome() {
  const navigate = useNavigate();
  const location = useLocation();

  const userDetails = location.state?.userDetails;

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users when component loads
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();

        setUsers(data);
      } catch (err) {
        setError("Unable to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (!userDetails) {
    return (
      <div className="page-container">
        <div className="form-card">
          <h2>Session information unavailable</h2>
          <button onClick={() => navigate("/")}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="welcome-container">

      <h1>Welcome, {userDetails.name}!</h1>

      <div className="user-summary">
        <h2>Your Details</h2>
        <p><strong>Email:</strong> {userDetails.email}</p>
        <p><strong>Phone:</strong> {userDetails.phone}</p>
        <p><strong>City:</strong> {userDetails.city}</p>
      </div>

      <h2>Users Retrieved From API</h2>

      {loading && <p>Loading users...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>City</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.address.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button onClick={() => navigate("/thank-you")}>
        Finish
      </button>

    </div>
  );
}

export default Welcome;
