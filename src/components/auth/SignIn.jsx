import { Link } from "react-router-dom";
import { useState } from "react";
import "./SignIn.css";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../utils/auth";

function SignIn() {

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Form submission

const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");

  if (!email.trim() || !password.trim()) {
    setMessage("Please enter your email and password.");
    return;
  }

  if (password.length < 8) {
    setMessage("Password must contain at least 8 characters.");
    return;
  }

  try {
    const result = await loginUser(email, password, rememberMe);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    // Keep the email available for compatibility with existing code.
    localStorage.setItem("transitos_user_email", result.user.email);

    navigate("/dashboard");
  } catch (error) {
    console.error("Login error:", error);
    setMessage("Unable to sign in. Please try again.");
  }
};


  return (
    <main className="signin-page">

      {/* LEFT SECTION - BRANDING */}

      <section className="signin-brand">

        <div className="brand-logo">
  <div className="brand-icon">
    T
    <i></i>
  </div>
  <span>
    Transit<span>OS</span>
  </span>
</div>
        <div className="brand-content">

          <span className="brand-tag">
            SMART LOGISTICS PLATFORM
          </span>

          <h1>
            Moving goods.
            <br />
            Connecting businesses.
          </h1>

          <p>
            Manage your logistics operations, vehicles,
            drivers and shipments from one centralized platform.
          </p>

        </div>

        <footer className="brand-footer">
          Smart Logistics. Seamless Operations.
        </footer>

      </section>


      {/* RIGHT SECTION - SIGN IN FORM */}

      <section className="signin-form-section">

        <div className="signin-card">

          <div className="mobile-brand">
  Transit<span>OS</span>
</div>
          <div className="signin-heading">

            <h2>Welcome back</h2>

            <p>
              Sign in to access your logistics dashboard.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            {/* EMAIL FIELD */}

            <div className="form-group">

              <label htmlFor="email">
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />

            </div>


            {/* PASSWORD FIELD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="password-wrapper">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* REMEMBER ME */}

            <div className="signin-options">

              <label className="remember-label">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />

                Remember me

              </label>

              

            </div>


            {/* MESSAGE */}

            {message && (
              <p className="signin-message" role="status">
                {message}
              </p>
            )}


            {/* SUBMIT BUTTON */}

            <button type="submit" className="signin-button">
              Sign In
            </button>

          </form>


          <p className="signin-bottom">
  Don't have an account?{" "}
  <Link to="/signup" className="signup-link">
    Create an account
  </Link>
</p>

        </div>

      </section>

    </main>
  );
}

export default SignIn;
