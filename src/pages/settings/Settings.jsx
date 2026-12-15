import { useState } from "react";
import { User, SunMedium, Moon, CheckCircle2, AlertCircle } from "lucide-react";
import { getCurrentUser, updateCurrentUserProfile } from "../../utils/auth";
import { useTheme } from "../../context/ThemeContext";
import "./Settings.css";

function Settings() {
  const { theme, setTheme } = useTheme();
  const [currentUser, setCurrentUser] = useState(getCurrentUser);
  const [fullName, setFullName] = useState(currentUser?.fullName || "");
  const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });

  const displayName = currentUser?.fullName || "Admin";

  function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileStatus({ type: "", message: "" });

    if (!fullName.trim()) {
      setProfileStatus({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    const result = updateCurrentUserProfile(fullName);

    if (!result.success) {
      setProfileStatus({
        type: "error",
        message: result.message,
      });
      return;
    }

    setCurrentUser(result.user);
    setFullName(result.user.fullName);
    setProfileStatus({
      type: "success",
      message: result.message,
    });
  }

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account profile and application appearance.</p>
        </div>
      </div>

      <div className="settings-sections">
        <section className="settings-card" aria-labelledby="profile-settings-title">
          <div className="settings-card-header">
            <span className="settings-card-icon">
              <User size={19} />
            </span>

            <div>
              <h2 id="profile-settings-title">Profile Settings</h2>
              <p>Update your personal display name used across TransitOS.</p>
            </div>
          </div>

          <div className="settings-profile-summary">
            <div className="settings-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="settings-profile-meta">
              <strong>{displayName}</strong>
              <span>
                {currentUser?.companyName
                  ? `${currentUser.companyName} · ${currentUser.email || ""}`
                  : currentUser?.email || "Active account"}
              </span>
            </div>
          </div>

          <form className="settings-form" onSubmit={handleProfileSubmit} noValidate>
            <div className="settings-form-grid">
              <div className="settings-field">
                <label htmlFor="settings-full-name">Full Name</label>
                <input
                  id="settings-full-name"
                  type="text"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (profileStatus.message) {
                      setProfileStatus({ type: "", message: "" });
                    }
                  }}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="settings-field">
                <label htmlFor="settings-email">Email Address</label>
                <input
                  id="settings-email"
                  type="email"
                  value={currentUser?.email || "Not available"}
                  disabled
                  readOnly
                />
              </div>

              <div className="settings-field">
                <label htmlFor="settings-company">Company</label>
                <input
                  id="settings-company"
                  type="text"
                  value={currentUser?.companyName || "Not available"}
                  disabled
                  readOnly
                />
              </div>

              <div className="settings-field">
                <label htmlFor="settings-account-id">Account ID</label>
                <input
                  id="settings-account-id"
                  type="text"
                  value={currentUser?.id || "Not available"}
                  disabled
                  readOnly
                />
              </div>
            </div>

            {profileStatus.message && (
              <div
                className={`settings-feedback ${profileStatus.type}`}
                role="status"
              >
                {profileStatus.type === "success" ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                <span>{profileStatus.message}</span>
              </div>
            )}

            <div className="settings-form-actions">
              <button type="submit" className="settings-save-btn">
                Save Changes
              </button>
            </div>
          </form>
        </section>

        <section className="settings-card" aria-labelledby="appearance-settings-title">
          <div className="settings-card-header">
            <span className="settings-card-icon">
              {theme === "dark" ? <Moon size={19} /> : <SunMedium size={19} />}
            </span>

            <div>
              <h2 id="appearance-settings-title">Appearance Settings</h2>
              <p>Select your preferred dashboard theme.</p>
            </div>
          </div>

          <div className="settings-appearance-row">
            <div className="settings-appearance-info">
              <label htmlFor="app-theme-select">App Theme</label>
              <p>Switch between Light Mode and Dark Mode across the dashboard.</p>
            </div>

            <select
              id="app-theme-select"
              className="settings-select"
              value={theme}
              onChange={(event) => setTheme(event.target.value)}
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Settings;
