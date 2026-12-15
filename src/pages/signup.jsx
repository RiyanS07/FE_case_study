import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordRules = [
    {
      label: "At least 8 characters",
      test: (password) => password.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      test: (password) => /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter (a-z)",
      test: (password) => /[a-z]/.test(password),
    },
    {
      label: "One number (0-9)",
      test: (password) => /[0-9]/.test(password),
    },
    {
      label: "One special character (@, #, $...)",
      test: (password) => /[^A-Za-z0-9]/.test(password),
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    const passwordValid = passwordRules.every((rule) =>
      rule.test(formData.password)
    );

    if (!passwordValid) {
      newErrors.password = "Password does not meet all requirements";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      alert("Sign Up successful! Please log in.");
      navigate("/");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Create Account</h1>
        <p>Sign up to get started</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="error">{errors.fullName}</p>
          )}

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

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
          {errors.email && (
            <p className="error">{errors.email}</p>
          )}

          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create password"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <div className="password-rules">
            <p>Password must contain:</p>

            {passwordRules.map((rule, index) => (
              <p
                key={index}
                style={{
                  color: rule.test(formData.password)
                    ? "green"
                    : "gray",
                }}
              >
                {rule.test(formData.password) ? "✓" : "○"} {rule.label}
              </p>
            ))}
          </div>

          {errors.password && (
            <p className="error">{errors.password}</p>
          )}

          <label>Confirm Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? "Hide Password" : "Show Password"}
          </button>

          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}

          <button type="submit">Create Account</button>
        </form>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

