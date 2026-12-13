import { Link } from "react-router-dom";
import { useState } from "react";
import "./SignUp.css";
import { registerUser } from "../../utils/auth";

function SignUp() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage("");
  };

  // Handle registration form

const handleSubmit = async (event) => {
  event.preventDefault();

  setMessage("");
  setMessageType("");

  if (formData.password.length < 8) {
    setMessage("Password must contain at least 8 characters.");
    setMessageType("error");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setMessage("Passwords do not match.");
    setMessageType("error");
    return;
  }

  if (!termsAccepted) {
    setMessage("Please accept the terms and conditions.");
    setMessageType("error");
    return;
  }

  try {
    const result = await registerUser({
      fullName: formData.fullName,
      companyName: formData.companyName,
      email: formData.email,
      password: formData.password,
    });

    setMessage(result.message);
    setMessageType(result.success ? "success" : "error");

    if (result.success) {
      setFormData({
        fullName: "",
        companyName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTermsAccepted(false);
    }
  } catch (error) {
    console.error("Registration error:", error);
    setMessage("Unable to create your account. Please try again.");
    setMessageType("error");
  }
};


  return (
    <main className="signup-page">

      {/* LEFT BRANDING SECTION */}

      <section className="signup-brand">
        <div className="brand-logo">
  <div className="brand-icon">
    T
    <i></i>
  </div>

  <span>
    Transit<span>OS</span>
  </span>
</div>

        <div className="signup-brand-content">

          <span className="brand-tag">
            SMART LOGISTICS PLATFORM
          </span>

          <h1>
            Simplify your
            <br />
            logistics journey.
          </h1>

          <p>
            Bring your vehicles, drivers and shipments
            together with one intelligent management platform.
          </p>

        </div>

        <footer className="brand-footer">
          Smart Logistics. Seamless Operations.
        </footer>

      </section>


      {/* RIGHT REGISTRATION SECTION */}

      <section className="signup-form-section">

        <div className="signup-card">
          <div className="mobile-brand">
  Transit<span>OS</span>
</div>


          <div className="signup-heading">

           <h2>Create your account</h2>

<p>
  Set up your workspace and manage your logistics operations.
</p>

          </div>


          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}

            <div className="signup-form-group">

              <label htmlFor="fullName">
                Full name
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                autoComplete="name"
                required
              />

            </div>


            {/* COMPANY NAME */}

            <div className="signup-form-group">

              <label htmlFor="companyName">
                Company name
              </label>

              <input
                id="companyName"
                name="companyName"
                type="text"
                placeholder="Enter your company name"
                value={formData.companyName}
                onChange={handleChange}
                autoComplete="organization"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="signup-form-group">

              <label htmlFor="signupEmail">
                Business email
              </label>

              <input
                id="signupEmail"
                name="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="signup-form-group">

              <label htmlFor="signupPassword">
                Password
              </label>

              <div className="signup-password-wrapper">

                <input
                  id="signupPassword"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="signup-form-group">

              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div className="signup-password-wrapper">

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* TERMS AND CONDITIONS */}

            <div className="signup-terms">

              <label>

                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(event) =>
                    setTermsAccepted(event.target.checked)
                  }
                />

                <span>
                  I agree to the terms and conditions.
                </span>

              </label>

            </div>


            {/* FEEDBACK MESSAGE */}

            {message && (
              <p
                className={`signup-message ${messageType}`}
                role="status"
              >
                {message}
              </p>
            )}


            {/* CREATE ACCOUNT BUTTON */}

            <button type="submit" className="signup-button">
              Create Account
            </button>

          </form>


          {/* SIGN IN LINK */}

          <p className="signup-bottom">
            Already have an account?{" "}
            <Link to="/signin">
              Sign in
            </Link>
          </p>

        </div>

      </section>

    </main>
  );
}

export default SignUp;
