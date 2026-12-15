
import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  Wallet,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logoutUser } from "../../utils/auth";
import "./Sidebar.css";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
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
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-top">
        <div className="brand">
  <div className="brand-icon">
    <span>T</span>
    <i></i>
  </div>

  {!collapsed && (
    <div className="brand-name">
      <h2>Transit<span>OS</span></h2>
      <span className="brand-tagline">LOGISTICS MANAGEMENT</span>
    </div>
  )}
</div>

        <button
          className="collapse-button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <div className="sidebar-section-label">
        {!collapsed && "WORKSPACE"}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              title={collapsed ? item.name : ""}
            >
              <Icon size={19} />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
          title={collapsed ? "Settings" : ""}
        >
          <Settings size={19} />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        <button
          type="button"
          className="sidebar-link logout-link sidebar-logout-button"
          onClick={handleLogout}
          title={collapsed ? "Logout" : ""}
        >
          <LogOut size={19} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
