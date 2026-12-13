
import { useEffect, useState } from "react";
import { useAppData } from "../../context/AppDataContext";
import {
  Wallet,
  Fuel,
  Wrench,
  Receipt,
  Plus,
  Search,
  Pencil,
  Trash2
} from "lucide-react";

import "./Expenses.css";

function Expenses() {
  const { data, setData } = useAppData();

  const expenses = data.expenses || [];
  const vehicles = data.vehicles || [];

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const [formData, setFormData] = useState({
    category: "Fuel",
    description: "",
    amount: "",
    vehicleId: "",
    date: new Date().toISOString().split("T")[0]
  });

  // Update descriptions of the four original expenses
  useEffect(() => {
    const descriptions = {
      1: "Diesel refill",
      2: "Vehicle servicing",
      3: "Highway toll charges",
      4: "Diesel refill"
    };

    setData((prev) => {
      const updatedExpenses = (prev.expenses || []).map((expense) => {
        if (descriptions[expense.id] && !expense.description) {
          return {
            ...expense,
            description: descriptions[expense.id]
          };
        }

        return expense;
      });

      return {
        ...prev,
        expenses: updatedExpenses
      };
    });
  }, [setData]);

  // Find vehicle registration using vehicle ID
  const getVehicleRegistration = (vehicleId) => {
    const vehicle = vehicles.find(
      (v) => String(v.id) === String(vehicleId)
    );

    return vehicle?.registration || "Not assigned";
  };

  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  // Format amount into Indian currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  // Open form for adding a new expense
  function handleAddExpense() {
    setEditingExpense(null);

    setFormData({
      category: "Fuel",
      description: "",
      amount: "",
      vehicleId: "",
      date: new Date().toISOString().split("T")[0]
    });

    setShowForm(true);
  }

  // Save or update expense
  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.amount || Number(formData.amount) <= 0) {
      alert("Please enter a valid expense amount.");
      return;
    }

    if (!formData.date) {
      alert("Please select an expense date.");
      return;
    }

    const newExpense = {
      id: editingExpense ? editingExpense.id : Date.now(),
      category: formData.category,
      description: formData.description,
      amount: Number(formData.amount),
      vehicleId: formData.vehicleId
        ? Number(formData.vehicleId)
        : "",
      date: formData.date
    };

    setData((prev) => ({
      ...prev,
      expenses: editingExpense
        ? (prev.expenses || []).map((expense) =>
            expense.id === editingExpense.id
              ? newExpense
              : expense
          )
        : [...(prev.expenses || []), newExpense]
    }));

    setShowForm(false);
    setEditingExpense(null);
  }

  // Open form with existing expense details
  function handleEditExpense(expense) {
    setEditingExpense(expense);

    setFormData({
      category: expense.category || "Fuel",
      description: expense.description || "",
      amount: expense.amount || "",
      vehicleId: expense.vehicleId
        ? String(expense.vehicleId)
        : "",
      date: expense.date || ""
    });

    setShowForm(true);
  }

  // Delete an expense
  function handleDeleteExpense(expenseId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
      return;
    }

    setData((prev) => ({
      ...prev,
      expenses: (prev.expenses || []).filter(
        (expense) => expense.id !== expenseId
      )
    }));
  }

  return (
    <div className="expenses-page">

      {/* Page Heading */}
      <div className="expenses-heading">
        <div>
          <h1>Expenses Management</h1>
          <p>Track and manage your logistics expenses.</p>
        </div>

        <button
          type="button"
          className="add-expense-btn"
          onClick={handleAddExpense}
        >
          <Plus size={18} />
          Record Expense
        </button>
      </div>

      {/* Add / Edit Expense Modal */}
      {showForm && (
        <div className="expense-modal-overlay">
          <div className="expense-modal">

            <div className="expense-modal-heading">
              <h2>
                {editingExpense
                  ? "Edit Expense"
                  : "Record New Expense"}
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Expense Category</label>

              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value
                  })
                }
              >
                <option value="Fuel">Fuel</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Toll">Toll</option>
                <option value="Other">Other</option>
              </select>

              <label>Description</label>

              <input
                type="text"
                placeholder="Enter expense description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
              />

              <label>Amount (₹)</label>

              <input
                type="number"
                min="1"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value
                  })
                }
                required
              />

              <label>Vehicle</label>

              <select
                value={formData.vehicleId}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    vehicleId: e.target.value
                  })
                }
              >
                <option value="">No vehicle selected</option>

                {vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.registration}
                  </option>
                ))}
              </select>

              <label>Expense Date</label>

              <input
                type="date"
                value={formData.date}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value
                  })
                }
                required
              />

              <div className="expense-form-actions">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit">
                  {editingExpense
                    ? "Update Expense"
                    : "Save Expense"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Expense Summary Cards */}
      <div className="expense-summary">

        <div className="expense-summary-card">
          <Wallet size={22} />
          <p>Total Expenses</p>
          <h2>{formatCurrency(totalExpenses)}</h2>
        </div>

        <div className="expense-summary-card">
          <Fuel size={22} />
          <p>Fuel Expenses</p>
          <h2>
            {formatCurrency(
              expenses
                .filter((e) => e.category === "Fuel")
                .reduce(
                  (sum, e) => sum + Number(e.amount || 0),
                  0
                )
            )}
          </h2>
        </div>

        <div className="expense-summary-card">
          <Wrench size={22} />
          <p>Maintenance</p>
          <h2>
            {formatCurrency(
              expenses
                .filter((e) => e.category === "Maintenance")
                .reduce(
                  (sum, e) => sum + Number(e.amount || 0),
                  0
                )
            )}
          </h2>
        </div>

        <div className="expense-summary-card">
          <Receipt size={22} />
          <p>Toll Expenses</p>
          <h2>
            {formatCurrency(
              expenses
                .filter((e) => e.category === "Toll")
                .reduce(
                  (sum, e) => sum + Number(e.amount || 0),
                  0
                )
            )}
          </h2>
        </div>

      </div>

      {/* All Expenses Table */}
      <div className="expenses-table-panel">

        <div className="expenses-table-heading">
          <div>
            <h3>All Expenses</h3>
            <p>View your recorded expense transactions.</p>
          </div>

          <div className="expense-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="expenses-table-wrapper">
          <table className="expenses-table">

            <thead>
              <tr>
                <th>CATEGORY</th>
                <th>DESCRIPTION</th>
                <th>VEHICLE</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {expenses
                .filter((expense) =>
                  `${expense.category} ${expense.description || ""} ${getVehicleRegistration(expense.vehicleId)}`
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
                )
                .map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.category}</td>

                    <td>{expense.description || "—"}</td>

                    <td>
                      {getVehicleRegistration(expense.vehicleId)}
                    </td>

                    <td>{expense.date}</td>

                    <td>{formatCurrency(expense.amount)}</td>

                    <td>
                      <div className="expense-action-buttons">

                        <button
                          type="button"
                          className="expense-edit-btn"
                          onClick={() => handleEditExpense(expense)}
                          title="Edit Expense"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="expense-delete-btn"
                          onClick={() =>
                            handleDeleteExpense(expense.id)
                          }
                          title="Delete Expense"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}

              {expenses.filter((expense) =>
                `${expense.category} ${expense.description || ""} ${getVehicleRegistration(expense.vehicleId)}`
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No expenses found.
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

export default Expenses;
