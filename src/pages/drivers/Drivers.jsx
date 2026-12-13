import { useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  X,
  Phone,
  CreditCard,
  UserCheck
} from "lucide-react";

import { useAppData } from "../../context/AppDataContext";
import "./Drivers.css";

function Drivers() {
  const { data, setData } = useAppData();

  const drivers = data.drivers || [];
  const vehicles = data.vehicles || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);

  const [formData, setFormData] = useState({
  name: "",
  phone: "",
  licenseNo: "",
  status: "Available",
  assignedVehicle: ""
});

  // Driver statistics
  const totalDrivers = drivers.length;

  const availableDrivers = drivers.filter(
    (driver) => driver.status === "Available"
  ).length;

  const onTripDrivers = drivers.filter(
    (driver) => driver.status === "On Trip"
  ).length;

  const onLeaveDrivers = drivers.filter(
    (driver) => driver.status === "On Leave"
  ).length;

  // Search and filter drivers
  const filteredDrivers = drivers.filter((driver) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (driver.name || "").toLowerCase().includes(search) ||
      (driver.phone || "").toLowerCase().includes(search) ||
      (driver.licenseNo || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || driver.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Open form for adding a driver
  function handleAddDriver() {
    setEditingDriver(null);
    
    setFormData({
  name: "",
  phone: "",
  licenseNo: "",
  status: "Available",
  assignedVehicle: ""
});

    setShowForm(true);
  }

  // Open form for editing a driver
  function handleEditDriver(driver) {
  setEditingDriver(driver);

  // Find the vehicle currently assigned to this driver
  const assignedVehicle = vehicles.find(
    (vehicle) => vehicle.driver === driver.name
  );

  setFormData({
    name: driver.name || "",
    phone: driver.phone || "",
    licenseNo: driver.licenseNo || "",
    status: driver.status || "Available",
    assignedVehicle: assignedVehicle?.registration || ""
  });

  setShowForm(true);
}

  // Update form fields
  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Save a new or edited driver

// Save a new or edited driver
function handleSubmit(event) {
  event.preventDefault();

  const name = formData.name.trim();
  const phone = formData.phone.trim();
  const licenseNo = formData.licenseNo.trim();

  if (!name) {
    alert("Please enter the driver's name.");
    return;
  }

  // Prevent duplicate license numbers
  const duplicateLicense = drivers.some(
    (driver) =>
      driver.licenseNo &&
      licenseNo &&
      driver.licenseNo.toLowerCase() === licenseNo.toLowerCase() &&
      driver.id !== editingDriver?.id
  );

  if (duplicateLicense) {
    alert("This license number is already registered.");
    return;
  }

  // Find the selected vehicle
  const selectedVehicle = vehicles.find(
    (vehicle) => vehicle.registration === formData.assignedVehicle
  );

  // Prevent assigning a vehicle already assigned to another driver
  if (
    selectedVehicle &&
    selectedVehicle.driver &&
    selectedVehicle.driver !== "Unassigned" &&
    selectedVehicle.driver !== editingDriver?.name
  ) {
    alert("This vehicle is already assigned to another driver.");
    return;
  }

  if (editingDriver) {
    const oldName = editingDriver.name;

    setData((previous) => ({
      ...previous,

      drivers: previous.drivers.map((driver) =>
        driver.id === editingDriver.id
          ? {
              ...driver,
              name,
              phone,
              licenseNo,
              status: formData.status
            }
          : driver
      ),

      vehicles: previous.vehicles.map((vehicle) => {
        // Assign the selected vehicle to this driver
        if (vehicle.registration === formData.assignedVehicle) {
          return { ...vehicle, driver: name };
        }

        // Unassign the driver's previously assigned vehicle
        if (vehicle.driver === oldName) {
          return { ...vehicle, driver: "Unassigned" };
        }

        return vehicle;
      })
    }));
  } else {
    const newDriver = {
      id: Date.now(),
      name,
      phone,
      licenseNo,
      status: formData.status
    };

    setData((previous) => ({
      ...previous,

      drivers: [...previous.drivers, newDriver],

      vehicles: previous.vehicles.map((vehicle) =>
        vehicle.registration === formData.assignedVehicle
          ? { ...vehicle, driver: name }
          : vehicle
      )
    }));
  }

  setShowForm(false);
  setEditingDriver(null);
}


  // Delete a driver
  function handleDeleteDriver(driver) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${driver.name}?`
    );

    if (!confirmed) return;

    setData((previous) => ({
      ...previous,

      drivers: previous.drivers.filter(
        (item) => item.id !== driver.id
      ),

      // Remove the deleted driver's name from vehicle assignments
      vehicles: previous.vehicles.map((vehicle) =>
        vehicle.driver === driver.name
          ? { ...vehicle, driver: "Unassigned" }
          : vehicle
      )
    }));
  }

  // Quickly update driver status
  function handleStatusChange(driverId, newStatus) {
    setData((previous) => ({
      ...previous,

      drivers: previous.drivers.map((driver) =>
        driver.id === driverId
          ? { ...driver, status: newStatus }
          : driver
      )
    }));
  }

  function getStatusClass(status) {
    switch (status) {
      case "Available":
        return "available";

      case "On Trip":
        return "on-trip";

      case "On Leave":
        return "on-leave";

      default:
        return "available";
    }
  }

  return (
    <div className="drivers-page">

      {/* Page heading */}
      <div className="drivers-heading">
        <div>
          <h1>Driver Management</h1>
          <p>Manage your drivers and monitor their availability.</p>
        </div>

        <button
          className="add-driver-btn"
          onClick={handleAddDriver}
        >
          <UserPlus size={18} />
          Add Driver
        </button>
      </div>

      {/* Summary cards */}
      <section className="driver-stats-grid">

        <div className="driver-stat-card">
          <div className="driver-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <p>Total Drivers</p>
            <h2>{totalDrivers}</h2>
            <span>Registered drivers</span>
          </div>
        </div>

        <div className="driver-stat-card">
          <div className="driver-stat-icon teal">
            <UserCheck size={21} />
          </div>
          <div>
            <p>Available Drivers</p>
            <h2>{availableDrivers}</h2>
            <span>Ready for assignment</span>
          </div>
        </div>

        <div className="driver-stat-card">
          <div className="driver-stat-icon orange">
            <Users size={21} />
          </div>
          <div>
            <p>Drivers On Trip</p>
            <h2>{onTripDrivers}</h2>
            <span>Currently assigned</span>
          </div>
        </div>

        <div className="driver-stat-card">
          <div className="driver-stat-icon purple">
            <Users size={21} />
          </div>
          <div>
            <p>Drivers On Leave</p>
            <h2>{onLeaveDrivers}</h2>
            <span>Currently unavailable</span>
          </div>
        </div>

      </section>

      {/* Drivers table panel */}
      <section className="drivers-panel">

        <div className="drivers-panel-heading">
          <div>
            <h3>All Drivers</h3>
            <p>View and manage registered drivers</p>
          </div>

          <span className="driver-count">
            {filteredDrivers.length} Drivers
          </span>
        </div>

        {/* Search and filters */}
        <div className="drivers-toolbar">

          <div className="driver-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, phone or license..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            className="driver-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="On Trip">On Trip</option>
            <option value="On Leave">On Leave</option>
          </select>

        </div>

        {/* Drivers table */}
        <div className="drivers-table-wrapper">
          <table className="drivers-table">

            <thead>
              <tr>
                <th>DRIVER</th>
                <th>PHONE NUMBER</th>
                <th>LICENSE NUMBER</th>
                <th>ASSIGNED VEHICLE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDrivers.length > 0 ? (
                filteredDrivers.map((driver) => {
                  const assignedVehicle = vehicles.find(
                    (vehicle) => vehicle.driver === driver.name
                  );

                  return (
                    <tr key={driver.id}>

                      <td>
                        <div className="driver-name-cell">
                          <div className="driver-avatar">
                            {driver.name?.charAt(0).toUpperCase() || "D"}
                          </div>

                          <strong>{driver.name}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="driver-contact">
                          <Phone size={14} />
                          {driver.phone || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="driver-contact">
                          <CreditCard size={14} />
                          {driver.licenseNo || "Not provided"}
                        </span>
                      </td>

                      <td>
                        {assignedVehicle
                          ? assignedVehicle.registration
                          : "Unassigned"}
                      </td>

                      <td>
                        <select
                          className={`driver-status-select ${getStatusClass(driver.status)}`}
                          value={driver.status}
                          onChange={(event) =>
                            handleStatusChange(
                              driver.id,
                              event.target.value
                            )
                          }
                        >
                          <option value="Available">Available</option>
                          <option value="On Trip">On Trip</option>
                          <option value="On Leave">On Leave</option>
                        </select>
                      </td>

                      <td>
                        <div className="driver-actions">

                          <button
                            className="driver-action-btn edit"
                            title="Edit Driver"
                            onClick={() => handleEditDriver(driver)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className="driver-action-btn delete"
                            title="Delete Driver"
                            onClick={() => handleDeleteDriver(driver)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="drivers-empty">
                    No drivers found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </section>

      {/* Add/Edit Driver Modal */}
      {showForm && (
        <div className="driver-modal-overlay">

          <div className="driver-modal">

            <div className="driver-modal-heading">
              <div>
                <h2>
                  {editingDriver ? "Edit Driver" : "Add New Driver"}
                </h2>
                <p>
                  {editingDriver
                    ? "Update the driver's information."
                    : "Enter the driver's details below."}
                </p>
              </div>

              <button
                type="button"
                className="driver-modal-close"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="driver-form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter driver's full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              

<div className="driver-form-group">
  <label>Assigned Vehicle</label>

  <select
    name="assignedVehicle"
    value={formData.assignedVehicle}
    onChange={handleInputChange}
  >
    <option value="">No Vehicle Assigned</option>

    {vehicles.map((vehicle) => {
      const assignedToAnotherDriver =
        vehicle.driver &&
        vehicle.driver !== "Unassigned" &&
        vehicle.driver !== editingDriver?.name;

      return (
        <option
          key={vehicle.id}
          value={vehicle.registration}
          disabled={assignedToAnotherDriver}
        >
          {vehicle.registration} - {vehicle.model}
          {assignedToAnotherDriver
            ? ` (Assigned to ${vehicle.driver})`
            : ""}
        </option>
      );
    })}
  </select>
</div>
 

              <div className="driver-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="driver-form-group">
                <label>License Number</label>
                <input
                  type="text"
                  name="licenseNo"
                  placeholder="Enter driving license number"
                  value={formData.licenseNo}
                  onChange={handleInputChange}
                />
              </div>

              <div className="driver-form-group">
                <label>Driver Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>

              <div className="driver-form-actions">

                <button
                  type="button"
                  className="driver-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="driver-save-btn"
                >
                  {editingDriver ? "Save Changes" : "Add Driver"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Drivers;