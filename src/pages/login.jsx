import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const isPasswordValid = (password) => {
    return(
        password.length >= 8 &&
        /[A-Z]/.test(password) && // at least one uppercase letter
        /[a-z]/.test(password) && // at least one lowercase letter
        /[0-9]/.test(password) && // at least one number
        /[^A-Za-z0-9]/.test(password) // at least one special character
    );
    
  };

  // Validate login form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (!isPasswordValid(formData.password)) {
      newErrors.password =
        "Password must contain at least 8 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      navigate("/user-details");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Welcome Back</h1>
        <p>Please login to continue</p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter username"
          />

          {errors.username && (
            <p className="error">{errors.username}</p>
          )}

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
          />

          {errors.password && (
            <p className="error">{errors.password}</p>
          )}

          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
