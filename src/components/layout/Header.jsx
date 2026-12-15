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
} from "lucide-react";
import "./Header.css";
import { getCurrentUser } from "../../utils/auth";
import { useAppData } from "../../context/AppDataContext";
import { searchDashboardData } from "../../utils/globalSearch";

const CATEGORY_ICONS = {
  shipments: Package,
  vehicles: Truck,
  drivers: Users,
  expenses: Wallet,
};

function Header() {
  const navigate = useNavigate();
  const { data } = useAppData();

  const currentUser = getCurrentUser();
  const ownerName = currentUser?.fullName || "Admin";

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchContainerRef = useRef(null);
  const searchInputRef = useRef(null);

  const searchResults = useMemo(
    () => searchDashboardData(data, searchQuery),
    [data, searchQuery]
  );

  const showSearchDropdown = isSearchOpen && searchQuery.trim().length > 0;

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }
    }

    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchOpen(true);
      } else if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchQuery(value);
    setIsSearchOpen(Boolean(value.trim()));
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

  return (
    <header className="dashboard-header">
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
