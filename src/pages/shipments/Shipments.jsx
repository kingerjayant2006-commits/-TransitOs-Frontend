
import { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Package
} from "lucide-react";

import { useAppData } from "../../context/AppDataContext";
import "./Shipments.css";

const emptyForm = {
  customer: "",
  origin: "",
  destination: "",
  date: new Date().toISOString().split("T")[0],
  status: "Pending",
  amount: ""
};

const statuses = ["Pending", "In Transit", "Delivered", "Delayed"];

function Shipments() {
  const { data, setData } = useAppData();

  const shipments = data.shipments || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredShipments = shipments.filter((shipment) => {
    const searchMatch =
      shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "All" || shipment.status === statusFilter;

    return searchMatch && statusMatch;
  });

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(Number(amount) || 0);

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (shipment) => {
    setEditingId(shipment.id);

    setFormData({
      customer: shipment.customer,
      origin: shipment.origin,
      destination: shipment.destination,
      date: shipment.date,
      status: shipment.status,
      amount: String(shipment.amount)
    });

    setError("");
    setShowForm(true);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (
      !formData.customer.trim() ||
      !formData.origin.trim() ||
      !formData.destination.trim() ||
      !formData.date ||
      formData.amount === ""
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (Number(formData.amount) <= 0 || !Number.isFinite(Number(formData.amount))) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (formData.origin.trim().toLowerCase() === formData.destination.trim().toLowerCase()) {
      setError("Origin and destination cannot be the same.");
      return;
    }

    const shipmentDetails = {
      customer: formData.customer.trim(),
      origin: formData.origin.trim(),
      destination: formData.destination.trim(),
      date: formData.date,
      status: formData.status,
      amount: Number(formData.amount)
    };

    if (editingId) {
      setData((previous) => ({
        ...previous,
        shipments: previous.shipments.map((shipment) =>
          shipment.id === editingId
            ? { ...shipment, ...shipmentDetails }
            : shipment
        )
      }));
    } else {
      const newShipment = {
        id: `TR-${Date.now()}`,
        ...shipmentDetails
      };

      setData((previous) => ({
        ...previous,
        shipments: [newShipment, ...previous.shipments]
      }));
    }

    setShowForm(false);
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleDelete = (shipmentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this shipment?"
    );

    if (!confirmed) return;

    setData((previous) => ({
      ...previous,
      shipments: previous.shipments.filter(
        (shipment) => shipment.id !== shipmentId
      )
    }));
  };

  const handleStatusChange = (shipmentId, newStatus) => {
    setData((previous) => ({
      ...previous,
      shipments: previous.shipments.map((shipment) =>
        shipment.id === shipmentId
          ? { ...shipment, status: newStatus }
          : shipment
      )
    }));
  };

  return (
    <div className="shipments-page">
      <div className="shipments-heading">
        <div>
          <h1>Shipments</h1>
          <p>Manage and monitor all your shipments.</p>
        </div>

        <button className="primary-button" onClick={openAddForm}>
          <Plus size={18} />
          Create Shipment
        </button>
      </div>

      <div className="shipment-summary">
        <div className="shipment-summary-card">
          <Package size={22} />
          <div>
            <span>Total Shipments</span>
            <strong>{shipments.length}</strong>
          </div>
        </div>

        <div className="shipment-summary-card">
          <span className="summary-dot pending-dot"></span>
          <div>
            <span>Pending</span>
            <strong>
              {shipments.filter((s) => s.status === "Pending").length}
            </strong>
          </div>
        </div>

        <div className="shipment-summary-card">
          <span className="summary-dot transit-dot"></span>
          <div>
            <span>In Transit</span>
            <strong>
              {shipments.filter((s) => s.status === "In Transit").length}
            </strong>
          </div>
        </div>

        <div className="shipment-summary-card">
          <span className="summary-dot delivered-dot"></span>
          <div>
            <span>Delivered</span>
            <strong>
              {shipments.filter((s) => s.status === "Delivered").length}
            </strong>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="shipment-form-panel">
          <div className="shipment-form-heading">
            <div>
              <h2>{editingId ? "Edit Shipment" : "Create New Shipment"}</h2>
              <p>Enter the shipment information below.</p>
            </div>

            <button
              type="button"
              className="close-form-button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="shipment-form-grid">
              <label>
                Customer Name
                <input
                  name="customer"
                  value={formData.customer}
                  onChange={handleInputChange}
                  placeholder="Enter customer name"
                />
              </label>

              <label>
                Origin
                <input
                  name="origin"
                  value={formData.origin}
                  onChange={handleInputChange}
                  placeholder="Enter origin city"
                />
              </label>

              <label>
                Destination
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  placeholder="Enter destination city"
                />
              </label>

              <label>
                Shipment Date
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                />
              </label>

              <label>
                Shipment Amount (₹)
                <input
                  type="number"
                  name="amount"
                  min="1"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="Enter amount"
                />
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {error && <p className="shipment-form-error">{error}</p>}

            <div className="shipment-form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                {editingId ? "Save Changes" : "Create Shipment"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="shipments-table-panel">
        <div className="shipments-toolbar">
          <div>
            <h2>All Shipments</h2>
            <p>{filteredShipments.length} shipment(s) found</p>
          </div>

          <div className="shipment-filters">
            <div className="shipment-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search ID or customer..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter shipments by status"
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="shipments-table-wrapper">
          <table className="shipments-table">
            <thead>
              <tr>
                <th>SHIPMENT ID</th>
                <th>CUSTOMER</th>
                <th>ROUTE</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredShipments.length > 0 ? (
                filteredShipments.map((shipment) => (
                  <tr key={shipment.id}>
                    <td className="shipment-table-id">{shipment.id}</td>
                    <td>{shipment.customer}</td>
                    <td>
                      {shipment.origin} → {shipment.destination}
                    </td>
                    <td>{shipment.date}</td>
                    <td>{formatCurrency(shipment.amount)}</td>
                    <td>
                      <select
                        className={`shipment-status-select ${shipment.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                        value={shipment.status}
                        onChange={(event) =>
                          handleStatusChange(shipment.id, event.target.value)
                        }
                        aria-label={`Change status for ${shipment.id}`}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="shipment-row-actions">
                        <button
                          className="edit-action"
                          onClick={() => openEditForm(shipment)}
                          aria-label={`Edit ${shipment.id}`}
                          title="Edit shipment"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-action"
                          onClick={() => handleDelete(shipment.id)}
                          aria-label={`Delete ${shipment.id}`}
                          title="Delete shipment"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="shipments-empty">
                    No shipments found. Try changing your search or filter.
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

export default Shipments;
