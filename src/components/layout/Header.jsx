import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronDown,
  X,
  Package,
  Truck,
  Users,
  Wallet,
  AlertTriangle,
  Clock3,
  Info,
  Check,
  CheckCheck,
  Settings,
  LogOut,
  Sun,
  Moon,
  Menu,
} from "lucide-react";
import "./Header.css";
import {
  getCurrentUser,
  logoutUser,
  USER_UPDATED_EVENT,
} from "../../utils/auth";
import { useAppData } from "../../context/AppDataContext";
import { useTheme } from "../../context/ThemeContext";
import { searchDashboardData } from "../../utils/globalSearch";
import {
  generateNotifications,
  loadReadNotificationIds,
  saveReadNotificationIds,
} from "../../utils/notifications";

const CATEGORY_ICONS = {
  shipments: Package,
  vehicles: Truck,
  drivers: Users,
  expenses: Wallet,
};

const SEVERITY_ICONS = {
  danger: AlertTriangle,
  warning: Clock3,
  info: Info,
};

function Header({ onOpenMobileMenu }) {
  const navigate = useNavigate();
  const { data } = useAppData();
  const { theme, toggleTheme } = useTheme();

  const [currentUser, setCurrentUser] = useState(getCurrentUser);
  const ownerName = currentUser?.fullName || "Admin";

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [readNotificationIds, setReadNotificationIds] = useState(
    loadReadNotificationIds
  );

  const searchContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const notificationsContainerRef = useRef(null);
  const profileContainerRef = useRef(null);

  const searchResults = useMemo(
    () => searchDashboardData(data, searchQuery),
    [data, searchQuery]
  );

  const notifications = useMemo(() => generateNotifications(data), [data]);

  const readNotificationSet = useMemo(
    () => new Set(readNotificationIds),
    [readNotificationIds]
  );

  const unreadCount = useMemo(
    () =>
      notifications.filter(
        (notification) => !readNotificationSet.has(notification.id)
      ).length,
    [notifications, readNotificationSet]
  );

  useEffect(() => {
    saveReadNotificationIds(readNotificationIds);
  }, [readNotificationIds]);

  const showSearchDropdown = isSearchOpen && searchQuery.trim().length > 0;

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }

      if (
        notificationsContainerRef.current &&
        !notificationsContainerRef.current.contains(event.target)
      ) {
        setIsNotificationsOpen(false);
      }

      if (
        profileContainerRef.current &&
        !profileContainerRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    }

    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
        searchInputRef.current?.focus();
        setIsSearchOpen(true);
      } else if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    function handleUserUpdated() {
      setCurrentUser(getCurrentUser());
    }

    window.addEventListener(USER_UPDATED_EVENT, handleUserUpdated);
    window.addEventListener("storage", handleUserUpdated);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(USER_UPDATED_EVENT, handleUserUpdated);
      window.removeEventListener("storage", handleUserUpdated);
    };
  }, []);

  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchQuery(value);
    setIsSearchOpen(Boolean(value.trim()));
    if (value.trim()) {
      setIsNotificationsOpen(false);
      setIsProfileOpen(false);
    }
  }

  function handleClearSearch() {
    setSearchQuery("");
    setIsSearchOpen(false);
    searchInputRef.current?.focus();
  }

  function handleSelectSearchResult(path) {
    setIsSearchOpen(false);
    navigate(path);
  }

  function handleToggleNotifications() {
    setIsSearchOpen(false);
    setIsProfileOpen(false);
    setIsNotificationsOpen((previous) => !previous);
  }

  function handleToggleProfile() {
    setIsSearchOpen(false);
    setIsNotificationsOpen(false);
    setIsProfileOpen((previous) => !previous);
  }

  function handleNavigateToSettings() {
    setIsProfileOpen(false);
    navigate("/dashboard/settings");
  }

  function handleProfileLogout() {
    logoutUser();
    setIsProfileOpen(false);
    navigate("/signin", { replace: true });
  }

  function markNotificationAsRead(notificationId) {
    setReadNotificationIds((previous) =>
      previous.includes(notificationId) ? previous : [...previous, notificationId]
    );
  }

  function handleMarkAllAsRead() {
    const allIds = notifications.map((notification) => notification.id);
    setReadNotificationIds((previous) =>
      Array.from(new Set([...previous, ...allIds]))
    );
  }

  function handleNotificationClick(notification) {
    markNotificationAsRead(notification.id);
    setIsNotificationsOpen(false);
    navigate(notification.path);
  }

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => onOpenMobileMenu?.()}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="header-search-wrapper" ref={searchContainerRef}>
        <div className="header-search">
          <Search size={18} />
          <input
            ref={searchInputRef}
            type="search"
            placeholder="Search anything..."
            aria-label="Search"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => {
              if (searchQuery.trim()) {
                setIsSearchOpen(true);
              }
            }}
          />
          {searchQuery ? (
            <button
              type="button"
              className="search-clear-button"
              onClick={handleClearSearch}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <span className="search-shortcut">⌘ K</span>
          )}
        </div>

        {showSearchDropdown && (
          <div className="header-search-dropdown" role="listbox" aria-label="Search results">
            {searchResults.total > 0 ? (
              <div className="search-results-list">
                {searchResults.groups.map((group) => {
                  const Icon = CATEGORY_ICONS[group.key] || Package;

                  return (
                    <div className="search-result-group" key={group.key}>
                      <div className="search-group-header">
                        <span>{group.label}</span>
                        <span>{group.items.length}</span>
                      </div>

                      {group.items.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          className="search-result-item"
                          onClick={() => handleSelectSearchResult(item.path)}
                          role="option"
                        >
                          <span className="search-result-icon">
                            <Icon size={15} />
                          </span>

                          <span className="search-result-content">
                            <strong>{item.title}</strong>
                            <span>{item.subtitle}</span>
                          </span>

                          {item.meta && (
                            <span className="search-result-meta">
                              {item.meta}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="search-empty-state">
                <strong>No matching records found</strong>
                <p>
                  No results for &ldquo;{searchQuery.trim()}&rdquo; across
                  shipments, vehicles, drivers, or expenses.
                </p>
              </div>
            )}
          </div>
        )}
        </div>
      </div>

      <div className="header-actions">
        <div className="header-icon-actions">
          <button
            type="button"
            className="theme-toggle-button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            title={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
          >
            {theme === "dark" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <div className="notification-wrapper" ref={notificationsContainerRef}>
          <button
            type="button"
            className="notification-button"
            aria-label={
              unreadCount > 0
                ? `Notifications (${unreadCount} unread)`
                : "Notifications"
            }
            aria-expanded={isNotificationsOpen}
            aria-haspopup="true"
            onClick={handleToggleNotifications}
          >
            <Bell size={19} />
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>

          {isNotificationsOpen && (
            <div
              className="notification-dropdown"
              role="region"
              aria-label="Notifications"
            >
              <div className="notification-dropdown-header">
                <div>
                  <strong>Notifications</strong>
                  <span>
                    {unreadCount > 0
                      ? `${unreadCount} unread alert${unreadCount === 1 ? "" : "s"}`
                      : "All notifications read"}
                  </span>
                </div>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="mark-all-read-button"
                    onClick={handleMarkAllAsRead}
                  >
                    <CheckCheck size={14} />
                    Mark all read
                  </button>
                )}
              </div>

              {notifications.length > 0 ? (
                <div className="notification-list">
                  {notifications.map((notification) => {
                    const SeverityIcon =
                      SEVERITY_ICONS[notification.severity] || Info;
                    const isRead = readNotificationSet.has(notification.id);

                    return (
                      <div
                        key={notification.id}
                        className={`notification-item ${isRead ? "read" : "unread"}`}
                      >
                        <button
                          type="button"
                          className="notification-item-trigger"
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <span
                            className={`notification-icon ${notification.severity}`}
                          >
                            <SeverityIcon size={15} />
                          </span>

                          <span className="notification-content">
                            <span className="notification-title-row">
                              <strong>{notification.title}</strong>
                              {!isRead && (
                                <span
                                  className="notification-unread-dot"
                                  aria-label="Unread"
                                ></span>
                              )}
                            </span>
                            <span className="notification-message">
                              {notification.message}
                            </span>
                            <span className="notification-meta">
                              {notification.meta}
                            </span>
                          </span>
                        </button>

                        {!isRead && (
                          <button
                            type="button"
                            className="notification-read-btn"
                            title="Mark as read"
                            aria-label={`Mark ${notification.title} as read`}
                            onClick={() =>
                              markNotificationAsRead(notification.id)
                            }
                          >
                            <Check size={13} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="notification-empty">
                  <strong>All caught up</strong>
                  <p>No active shipment or fleet alerts right now.</p>
                </div>
              )}
            </div>
          )}
          </div>
        </div>

        <div className="header-divider"></div>

        <div className="profile-wrapper" ref={profileContainerRef}>
          <button
            type="button"
            className="admin-profile"
            onClick={handleToggleProfile}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
          >
            <div className="admin-avatar">
              {ownerName.charAt(0).toUpperCase()}
            </div>

            <div className="admin-details">
              <strong>{ownerName}</strong>
              <span>Owner</span>
            </div>

            <ChevronDown size={16} className="profile-chevron" />
          </button>

          {isProfileOpen && (
            <div className="profile-dropdown" role="menu" aria-label="Profile options">
              <div className="profile-dropdown-header">
                <strong>{ownerName}</strong>
                <span>{currentUser?.email || "Signed in"}</span>
              </div>

              <div className="profile-dropdown-menu">
                <button
                  type="button"
                  className="profile-menu-item"
                  role="menuitem"
                  onClick={handleNavigateToSettings}
                >
                  <Settings size={15} />
                  <span>Settings</span>
                </button>

                <button
                  type="button"
                  className="profile-menu-item logout"
                  role="menuitem"
                  onClick={handleProfileLogout}
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
