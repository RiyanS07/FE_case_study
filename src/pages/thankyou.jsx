import { useNavigate } from "react-router-dom";

function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="form-card thank-you">

        <div className="success-icon">✓</div>

        <h1>Thank You!</h1>

        <p>
          Your journey has been completed successfully.
        </p>

        <p>
          Thank you for using our User Management Portal.
        </p>

        <button onClick={() => navigate("/")}>
          Back to Login
        </button>

      </div>
    </div>
  );
}

export default ThankYou;
