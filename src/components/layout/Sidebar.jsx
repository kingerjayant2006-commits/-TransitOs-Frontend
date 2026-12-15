
import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  Wallet,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logoutUser } from "../../utils/auth";
import "./Sidebar.css";

function Sidebar({ isMobileOpen = false, onCloseMobile }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const isDesktopCollapsed = collapsed && !isMobileOpen;

  function handleLogout() {
    onCloseMobile?.();
    logoutUser();
    navigate("/signin", { replace: true });
  }

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Shipments", path: "/dashboard/shipments", icon: Package },
    { name: "Vehicles", path: "/dashboard/vehicles", icon: Truck },
    { name: "Drivers", path: "/dashboard/drivers", icon: Users },
    { name: "Expenses", path: "/dashboard/expenses", icon: Wallet },
    
  ];

  return (
    <aside
      className={`sidebar ${isDesktopCollapsed ? "collapsed" : ""} ${
        isMobileOpen ? "mobile-open" : ""
      }`}
    >
      <div className="sidebar-top">
        <div className="brand">
  <div className="brand-icon">
    <span>T</span>
    <i></i>
  </div>

  {!isDesktopCollapsed && (
    <div className="brand-name">
      <h2>Transit<span>OS</span></h2>
      <span className="brand-tagline">LOGISTICS MANAGEMENT</span>
    </div>
  )}
</div>

        <button
          type="button"
          className="collapse-button desktop-collapse-button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        <button
          type="button"
          className="mobile-close-button"
          onClick={() => onCloseMobile?.()}
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>
      </div>

      <div className="sidebar-section-label">
        {!isDesktopCollapsed && "WORKSPACE"}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => onCloseMobile?.()}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              title={isDesktopCollapsed ? item.name : ""}
            >
              <Icon size={19} />
              {!isDesktopCollapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/dashboard/settings"
          onClick={() => onCloseMobile?.()}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
          title={isDesktopCollapsed ? "Settings" : ""}
        >
          <Settings size={19} />
          {!isDesktopCollapsed && <span>Settings</span>}
        </NavLink>

        <button
          type="button"
          className="sidebar-link logout-link sidebar-logout-button"
          onClick={handleLogout}
          title={isDesktopCollapsed ? "Logout" : ""}
        >
          <LogOut size={19} />
          {!isDesktopCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
