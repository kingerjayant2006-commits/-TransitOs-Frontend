import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser, USER_UPDATED_EVENT } from "../utils/auth";

import {
  Package,
  Truck,
  Users,
  CheckCircle2,
  Clock3,
  Wallet,
  ArrowUpRight,
  FilePlus,
  UserPlus,
  Receipt,
  Fuel,
  Wrench,
  CircleDollarSign
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

import { useAppData } from "../context/AppDataContext";
import "./Dashboard.css";

function Dashboard() {
  const { data } = useAppData();

  const {
    shipments = [],
    vehicles = [],
    drivers = [],
    expenses = []
  } = data;

  // Current user
  const [currentUser, setCurrentUser] = useState(getCurrentUser);
  const ownerName = currentUser?.fullName || "Admin";

  useEffect(() => {
    function handleUserUpdated() {
      setCurrentUser(getCurrentUser());
    }

    window.addEventListener(USER_UPDATED_EVENT, handleUserUpdated);
    window.addEventListener("storage", handleUserUpdated);

    return () => {
      window.removeEventListener(USER_UPDATED_EVENT, handleUserUpdated);
      window.removeEventListener("storage", handleUserUpdated);
    };
  }, []);

  // Today's day and date
  const today = new Date();

  const currentDay = today.toLocaleDateString("en-IN", {
    weekday: "long"
  });

  const currentDate = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Format currency in Indian Rupees
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(Number(amount || 0));

  // Shipment statistics
  const totalShipments = shipments.length;

  const deliveredShipments = shipments.filter(
    (shipment) => shipment.status === "Delivered"
  ).length;

  const activeShipments = shipments.filter(
    (shipment) =>
      shipment.status === "In Transit" ||
      shipment.status === "Pending" ||
      shipment.status === "Delayed"
  ).length;

  // Vehicle statistics
  const totalVehicles = vehicles.length;

  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available"
  ).length;

  // Driver statistics
  const totalDrivers = drivers.length;

  const availableDrivers = drivers.filter(
    (driver) => driver.status === "Available"
  ).length;

  // Expense statistics
  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const fuelExpenses = expenses
    .filter((expense) => expense.category === "Fuel")
    .reduce((total, expense) => total + Number(expense.amount || 0), 0);

  const maintenanceExpenses = expenses
    .filter((expense) => expense.category === "Maintenance")
    .reduce((total, expense) => total + Number(expense.amount || 0), 0);

  const tollExpenses = expenses
    .filter((expense) => expense.category === "Toll")
    .reduce((total, expense) => total + Number(expense.amount || 0), 0);

  const otherExpenses = expenses
    .filter((expense) => expense.category === "Other")
    .reduce((total, expense) => total + Number(expense.amount || 0), 0);

  // Dashboard statistic cards
  const stats = [
    {
      title: "Total Shipments",
      value: totalShipments,
      icon: Package,
      color: "blue",
      subtitle: "All registered shipments"
    },
    {
      title: "Active Shipments",
      value: activeShipments,
      icon: Clock3,
      color: "orange",
      subtitle: "Pending, transit & delayed"
    },
    {
      title: "Delivered Shipments",
      value: deliveredShipments,
      icon: CheckCircle2,
      color: "green",
      subtitle: "Successfully delivered"
    },
    {
      title: "Registered Vehicles",
      value: totalVehicles,
      icon: Truck,
      color: "purple",
      subtitle: "Total fleet size"
    },
    {
      title: "Available Vehicles",
      value: availableVehicles,
      icon: Truck,
      color: "teal",
      subtitle: "Ready for assignment"
    },
    {
      title: "Registered Drivers",
      value: totalDrivers,
      icon: Users,
      color: "blue",
      subtitle: "Total registered drivers"
    },
    {
      title: "Available Drivers",
      value: availableDrivers,
      icon: Users,
      color: "teal",
      subtitle: "Ready for assignment"
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: Wallet,
      color: "orange",
      subtitle: `${expenses.length} recorded expenses`
    }
  ];

  // Shipment status distribution
  const statusData = [
    {
      name: "Delivered",
      value: deliveredShipments,
      color: "#14b8a6"
    },
    {
      name: "In Transit",
      value: shipments.filter((s) => s.status === "In Transit").length,
      color: "#2f5ee8"
    },
    {
      name: "Pending",
      value: shipments.filter((s) => s.status === "Pending").length,
      color: "#f5a623"
    },
    {
      name: "Delayed",
      value: shipments.filter((s) => s.status === "Delayed").length,
      color: "#e45b65"
    }
  ];

  // Illustrative monthly shipment trend
  const monthlyData = [
    { month: "Jul", shipments: 45 },
    { month: "Aug", shipments: 39 },
    { month: "Sep", shipments: 58 },
    { month: "Oct", shipments: 52 },
    { month: "Nov", shipments: 32 },
    { month: "Dec", shipments: totalShipments }
  ];

  // Recent expenses
  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Expense category breakdown
  const expenseBreakdown = [
    {
      title: "Fuel",
      amount: fuelExpenses,
      icon: Fuel,
      color: "orange"
    },
    {
      title: "Maintenance",
      amount: maintenanceExpenses,
      icon: Wrench,
      color: "blue"
    },
    {
      title: "Toll",
      amount: tollExpenses,
      icon: Receipt,
      color: "teal"
    },
    {
      title: "Other",
      amount: otherExpenses,
      icon: CircleDollarSign,
      color: "purple"
    }
  ];

  // Quick actions
  const quickActions = [
    {
      label: "Create Shipment",
      icon: FilePlus,
      path: "/dashboard/shipments"
    },
    {
      label: "Add Vehicle",
      icon: Truck,
      path: "/dashboard/vehicles"
    },
    {
      label: "Register Driver",
      icon: UserPlus,
      path: "/dashboard/drivers"
    },
    {
      label: "Record Expense",
      icon: Receipt,
      path: "/dashboard/expenses"
    }
  ];

  return (
    <div className="overview-page">

      {/* Page heading */}
      <div className="overview-heading">
        <div>
          <h1>Welcome, {ownerName}!</h1>
          <p>
            Here's what's happening with your logistics operations today.
          </p>
        </div>

        <div className="overview-date">
          <span>{currentDay.toUpperCase()}</span>
          <strong>{currentDate}</strong>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div className="stat-information">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.subtitle}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Charts */}
      <section className="charts-grid">

        {/* Shipment Trends */}
        <div className="dashboard-panel shipment-trend-panel">
          <div className="panel-heading">
            <div>
              <h3>Shipment Trends</h3>
              <p>Monthly shipment activity</p>
            </div>

            <span className="panel-period">Last 6 months</span>
          </div>

          <div className="trend-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient
                    id="shipmentGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#14b8a6"
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor="#14b8a6"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--tos-chart-grid)"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis axisLine={false} tickLine={false} />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="shipments"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  fill="url(#shipmentGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shipment Status */}
        <div className="dashboard-panel status-panel">
          <div className="panel-heading">
            <div>
              <h3>Shipment Status</h3>
              <p>Current shipment distribution</p>
            </div>
          </div>

          <div className="status-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={57}
                  outerRadius={83}
                  paddingAngle={4}
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="status-legend">
            {statusData.map((item) => (
              <div className="legend-item" key={item.name}>
                <span>
                  <i style={{ background: item.color }}></i>
                  {item.name}
                </span>

                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Expense Overview */}
      <section className="dashboard-panel expense-overview-panel">
        <div className="expense-overview-header">
          <div>
            <h3>Expense Overview</h3>
            <p>Operational expense breakdown</p>
          </div>

          <div className="expense-total">
            <span>Total Expenses</span>
            <strong>{formatCurrency(totalExpenses)}</strong>
          </div>

          <Link
            to="/dashboard/expenses"
            className="view-all-link"
          >
            Manage <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="expense-summary-grid">
          {expenseBreakdown.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="expense-summary-card"
                key={item.title}
              >
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={19} />
                </div>

                <div>
                  <p>{item.title}</p>
                  <h3>{formatCurrency(item.amount)}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Shipments and Quick Actions */}
      <section className="bottom-grid">

        {/* Recent Shipments */}
        <div className="dashboard-panel recent-shipments">
          <div className="panel-heading">
            <div>
              <h3>Recent Shipments</h3>
              <p>Latest shipment activity</p>
            </div>

            <Link
              to="/dashboard/shipments"
              className="view-all-link"
            >
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="shipment-table-wrapper">
            <table className="shipment-table">
              <thead>
                <tr>
                  <th>SHIPMENT ID</th>
                  <th>CUSTOMER</th>
                  <th>ROUTE</th>
                  <th>STATUS</th>
                  <th>AMOUNT</th>
                </tr>
              </thead>

              <tbody>
                {shipments.map((shipment) => (
                  <tr key={shipment.id}>
                    <td className="shipment-id">
                      {shipment.id}
                    </td>

                    <td>{shipment.customer}</td>

                    <td>
                      {shipment.origin} → {shipment.destination}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${shipment.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {shipment.status}
                      </span>
                    </td>

                    <td className="amount-cell">
                      {formatCurrency(shipment.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used operations</p>
            </div>
          </div>

          <div className="quick-actions-list">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  to={action.path}
                  className="quick-action"
                  key={action.label}
                >
                  <span className="quick-action-icon">
                    <Icon size={19} />
                  </span>

                  <strong>{action.label}</strong>

                  <ArrowUpRight size={16} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Expenses */}
      <section className="dashboard-panel recent-expenses-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Expenses</h3>
            <p>Latest recorded expenses</p>
          </div>

          <Link
            to="/dashboard/expenses"
            className="view-all-link"
          >
            View all <ArrowUpRight size={15} />
          </Link>
        </div>

        {recentExpenses.length === 0 ? (
          <p className="empty-expenses">
            No expenses recorded yet.
          </p>
        ) : (
          <div className="shipment-table-wrapper">
            <table className="shipment-table">
              <thead>
                <tr>
                  <th>CATEGORY</th>
                  <th>DESCRIPTION</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                </tr>
              </thead>

              <tbody>
                {recentExpenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.category || "Other"}</td>
                    <td>{expense.description || "—"}</td>
                    <td>{expense.date || "—"}</td>

                    <td className="amount-cell">
                      {formatCurrency(expense.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Footer */}
      <p className="dashboard-disclaimer">
        TransitOS preview data — figures are illustrative and stored locally.
      </p>

    </div>
  );
}

export default Dashboard;