import { Search, Bell, ChevronDown } from "lucide-react";
import "./Header.css";
import { getCurrentUser } from "../../utils/auth";

function Header() {
  const currentUser = getCurrentUser();
const ownerName = currentUser?.fullName || "Admin";  
  return (
    <header className="dashboard-header">
      <div className="header-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search anything..."
          aria-label="Search"
        />
        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="header-actions">
        <button className="notification-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-divider"></div>


<div className="admin-profile">
  <div className="admin-avatar">
    {ownerName.charAt(0).toUpperCase()}
  </div>

  <div className="admin-details">
    <strong>{ownerName}</strong>
    <span>Owner</span>
  </div>

  <ChevronDown size={16} className="profile-chevron" />
</div>
  
      </div>
    </header>
  );
}

export default Header;
