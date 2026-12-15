import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDetails() {
  const navigate = useNavigate();

  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    city: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDetails({
      ...details,
      [name]: value
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!details.name.trim()) {
      newErrors.name = "Name is required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(details.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^[0-9]{10}$/.test(details.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!details.city.trim()) {
      newErrors.city = "City is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      navigate("/welcome", {
        state: { userDetails: details }
      });
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>User Details</h1>
        <p>Please enter your information</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            value={details.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error">{errors.name}</p>}

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={details.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={details.phone}
            onChange={handleChange}
            placeholder="Enter 10-digit phone number"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}

          <label>City</label>
          <input
            name="city"
            value={details.city}
            onChange={handleChange}
            placeholder="Enter your city"
          />
          {errors.city && <p className="error">{errors.city}</p>}

          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}

export default UserDetails;
