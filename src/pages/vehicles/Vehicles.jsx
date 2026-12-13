
import { useState } from "react";
import {
  Truck,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save
} from "lucide-react";

import { useAppData } from "../../context/AppDataContext";
import "./Vehicles.css";

const emptyForm = {
  registration: "",
  type: "Truck",
  model: "",
  capacity: "",
  driver: "Unassigned",
  status: "Available"
};

function Vehicles() {
  const { data, setData } = useAppData();

  const vehicles = data.vehicles || [];
  const drivers = data.drivers || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  // Vehicle summary counts
  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available"
  ).length;
  const onTripVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "On Trip"
  ).length;
  const maintenanceVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Maintenance"
  ).length;

  // Search and filter
  const filteredVehicles = vehicles.filter((vehicle) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      vehicle.registration?.toLowerCase().includes(search) ||
      vehicle.model?.toLowerCase().includes(search) ||
      vehicle.type?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || vehicle.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function openAddForm() {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(vehicle) {
    setEditingId(vehicle.id);
    setFormData({
      registration: vehicle.registration || "",
      type: vehicle.type || "Truck",
      model: vehicle.model || "",
      capacity: vehicle.capacity ?? "",
      driver: vehicle.driver || "Unassigned",
      status: vehicle.status || "Available"
    });
    setError("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const registration = formData.registration.trim().toUpperCase();
    const model = formData.model.trim();
    const capacity = Number(formData.capacity);

    if (!registration || !model || !formData.capacity) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!Number.isFinite(capacity) || capacity <= 0) {
      setError("Capacity must be greater than zero.");
      return;
    }

    const duplicateVehicle = vehicles.some(
      (vehicle) =>
        vehicle.registration?.toUpperCase() === registration &&
        vehicle.id !== editingId
    );

    if (duplicateVehicle) {
      setError("A vehicle with this registration number already exists.");
      return;
    }

    const vehicleDetails = {
      registration,
      type: formData.type,
      model,
      capacity,
      driver: formData.driver,
      status: formData.status
    };

    if (editingId !== null) {
      setData((previous) => ({
        ...previous,
        vehicles: previous.vehicles.map((vehicle) =>
          vehicle.id === editingId
            ? { ...vehicle, ...vehicleDetails }
            : vehicle
        )
      }));
    } else {
      const newVehicle = {
        id: Date.now(),
        ...vehicleDetails
      };

      setData((previous) => ({
        ...previous,
        vehicles: [...previous.vehicles, newVehicle]
      }));
    }

    closeForm();
  }
  
function handleQuickUpdate(vehicleId, field, value) {
  setData((previous) => ({
    ...previous,
    vehicles: previous.vehicles.map((vehicle) =>
      vehicle.id === vehicleId
        ? { ...vehicle, [field]: value }
        : vehicle
    )
  }));
}

  function handleDelete(vehicle) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${vehicle.registration}?`
    );

    if (!confirmed) return;

    setData((previous) => ({
      ...previous,
      vehicles: previous.vehicles.filter(
        (item) => item.id !== vehicle.id
      )
    }));
  }

  return (
    <div className="vehicles-page">

      {/* Page heading */}
      <div className="vehicles-heading">
        <div>
          <h1>Vehicle Management</h1>
          <p>Manage your fleet, vehicle details and availability.</p>
        </div>

        <button className="vehicle-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Vehicle
        </button>
      </div>

      {/* Summary cards */}
      <div className="vehicle-stats">

        <div className="vehicle-stat-card">
          <div className="vehicle-stat-icon total">
            <Truck size={21} />
          </div>
          <div>
            <p>Total Vehicles</p>
            <h2>{totalVehicles}</h2>
          </div>
        </div>

        <div className="vehicle-stat-card">
          <div className="vehicle-stat-icon available">
            <Truck size={21} />
          </div>
          <div>
            <p>Available</p>
            <h2>{availableVehicles}</h2>
          </div>
        </div>

        <div className="vehicle-stat-card">
          <div className="vehicle-stat-icon on-trip">
            <Truck size={21} />
          </div>
          <div>
            <p>On Trip</p>
            <h2>{onTripVehicles}</h2>
          </div>
        </div>

        <div className="vehicle-stat-card">
          <div className="vehicle-stat-icon maintenance">
            <Truck size={21} />
          </div>
          <div>
            <p>Maintenance</p>
            <h2>{maintenanceVehicles}</h2>
          </div>
        </div>

      </div>

      {/* Vehicle form */}
      {showForm && (
        <div className="vehicle-form-card">
          <div className="vehicle-form-heading">
            <h2>
              {editingId !== null ? "Edit Vehicle" : "Register New Vehicle"}
            </h2>

            <button
              type="button"
              className="vehicle-close-btn"
              onClick={closeForm}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="vehicle-form-grid">

              <div className="vehicle-field">
                <label>Registration Number *</label>
                <input
                  name="registration"
                  value={formData.registration}
                  onChange={handleInputChange}
                  placeholder="e.g. PB10AB1234"
                  required
                />
              </div>

              <div className="vehicle-field">
                <label>Vehicle Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                >
                  <option value="Truck">Truck</option>
                  <option value="Trailer">Trailer</option>
                  <option value="Container">Container</option>
                  <option value="Tanker">Tanker</option>
                  <option value="Pickup">Pickup</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="vehicle-field">
                <label>Vehicle Model *</label>
                <input
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  placeholder="e.g. Tata 407"
                  required
                />
              </div>

              <div className="vehicle-field">
                <label>Capacity (Tonnes) *</label>
                <input
                  type="number"
                  name="capacity"
                  min="0.1"
                  step="0.1"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="e.g. 10"
                  required
                />
              </div>

              <div className="vehicle-field">
                <label>Assigned Driver</label>
                <select
                  name="driver"
                  value={formData.driver}
                  onChange={handleInputChange}
                >
                  <option value="Unassigned">Unassigned</option>

                  {drivers.map((driver) => {
                    const driverName =
                      driver.name || driver.fullName || "Unnamed Driver";

                    return (
                      <option key={driver.id} value={driverName}>
                        {driverName}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="vehicle-field">
                <label>Vehicle Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

            </div>

            {error && <p className="vehicle-error">{error}</p>}

            <div className="vehicle-form-actions">
              <button
                type="button"
                className="vehicle-cancel-btn"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button type="submit" className="vehicle-save-btn">
                <Save size={17} />
                {editingId !== null ? "Save Changes" : "Register Vehicle"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and filter */}
      <div className="vehicle-toolbar">
        <div className="vehicle-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search registration, model or type..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          className="vehicle-filter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Available">Available</option>
          <option value="On Trip">On Trip</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      {/* Vehicle table */}
      <div className="vehicle-table-card">
        <div className="vehicle-table-heading">
          <div>
            <h2>Registered Vehicles</h2>
            <p>{filteredVehicles.length} vehicle(s) found</p>
          </div>
        </div>

        <div className="vehicle-table-wrapper">
          <table className="vehicle-table">
            <thead>
              <tr>
                <th>Registration</th>
                <th>Vehicle Type</th>
                <th>Model</th>
                <th>Capacity</th>
                <th>Assigned Driver</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredVehicles.length > 0 ? (
                filteredVehicles.map((vehicle) => (
                  <tr key={vehicle.id}>
                    <td className="vehicle-registration">
                      {vehicle.registration}
                    </td>

                    <td>{vehicle.type || "—"}</td>
                    <td>{vehicle.model || "—"}</td>

                    <td>
                      {vehicle.capacity
                        ? `${vehicle.capacity} tonnes`
                        : "—"}
                    </td>

                    
<td>
  <select
    className="vehicle-inline-select"
    value={vehicle.driver || "Unassigned"}
    onChange={(event) =>
      handleQuickUpdate(
        vehicle.id,
        "driver",
        event.target.value
      )
    }
  >
    <option value="Unassigned">Unassigned</option>

    {drivers.map((driver) => {
      const driverName =
        driver.name || driver.fullName || "Unnamed Driver";

      return (
        <option key={driver.id} value={driverName}>
          {driverName}
        </option>
      );
    })}
  </select>
</td>


                   
<td>
  <select
    className={`vehicle-inline-select vehicle-status-select ${
      vehicle.status === "Available"
        ? "status-available"
        : vehicle.status === "On Trip"
          ? "status-on-trip"
          : "status-maintenance"
    }`}
    value={vehicle.status}
    onChange={(event) =>
      handleQuickUpdate(
        vehicle.id,
        "status",
        event.target.value
      )
    }
  >
    <option value="Available">Available</option>
    <option value="On Trip">On Trip</option>
    <option value="Maintenance">Maintenance</option>
  </select>
</td>


                    <td>
                      <div className="vehicle-actions">
                        <button
                          title="Edit vehicle"
                          className="vehicle-edit-btn"
                          onClick={() => openEditForm(vehicle)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete vehicle"
                          className="vehicle-delete-btn"
                          onClick={() => handleDelete(vehicle)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="vehicle-empty">
                    No vehicles found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Vehicles;