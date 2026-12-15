const READ_NOTIFICATIONS_KEY = "transitos_read_notifications";

export function loadReadNotificationIds() {
  try {
    const saved = localStorage.getItem(READ_NOTIFICATIONS_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReadNotificationIds(ids) {
  try {
    localStorage.setItem(READ_NOTIFICATIONS_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error("Unable to save read notifications:", error);
  }
}

export function generateNotifications(data = {}) {
  const shipments = data.shipments || [];
  const vehicles = data.vehicles || [];
  const drivers = data.drivers || [];

  const notifications = [];

  shipments.forEach((shipment) => {
    if (shipment.status === "Delayed") {
      notifications.push({
        id: `shipment-delayed-${shipment.id}`,
        severity: "danger",
        category: "shipments",
        title: `Shipment ${shipment.id} Delayed`,
        message: `${shipment.customer} (${shipment.origin} → ${shipment.destination})`,
        meta: shipment.date || "Action required",
        path: "/dashboard/shipments",
      });
    } else if (shipment.status === "Pending") {
      notifications.push({
        id: `shipment-pending-${shipment.id}`,
        severity: "warning",
        category: "shipments",
        title: `Shipment ${shipment.id} Pending`,
        message: `${shipment.customer} awaiting dispatch (${shipment.origin} → ${shipment.destination})`,
        meta: shipment.date || "Pending",
        path: "/dashboard/shipments",
      });
    } else if (shipment.status === "In Transit") {
      notifications.push({
        id: `shipment-transit-${shipment.id}`,
        severity: "info",
        category: "shipments",
        title: `Shipment ${shipment.id} In Transit`,
        message: `${shipment.customer} en route (${shipment.origin} → ${shipment.destination})`,
        meta: shipment.date || "Active",
        path: "/dashboard/shipments",
      });
    }
  });

  vehicles.forEach((vehicle) => {
    if (vehicle.status === "Maintenance") {
      notifications.push({
        id: `vehicle-maintenance-${vehicle.id}`,
        severity: "danger",
        category: "vehicles",
        title: `Vehicle ${vehicle.registration} in Maintenance`,
        message: `${vehicle.model || vehicle.type || "Fleet vehicle"} is unavailable for dispatch`,
        meta: vehicle.type || "Maintenance",
        path: "/dashboard/vehicles",
      });
    } else if (!vehicle.driver || vehicle.driver === "Unassigned") {
      notifications.push({
        id: `vehicle-unassigned-${vehicle.id}`,
        severity: "warning",
        category: "vehicles",
        title: `Vehicle ${vehicle.registration} Unassigned`,
        message: `${vehicle.model || vehicle.type || "Fleet vehicle"} has no driver assigned`,
        meta: vehicle.status || "Unassigned",
        path: "/dashboard/vehicles",
      });
    }
  });

  drivers.forEach((driver) => {
    if (driver.status === "On Leave") {
      notifications.push({
        id: `driver-leave-${driver.id}`,
        severity: "warning",
        category: "drivers",
        title: `Driver ${driver.name} On Leave`,
        message: "Currently unavailable for route assignment",
        meta: driver.phone || "On Leave",
        path: "/dashboard/drivers",
      });
    }
  });

  const severityOrder = { danger: 0, warning: 1, info: 2 };
  notifications.sort(
    (a, b) => (severityOrder[a.severity] ?? 3) - (severityOrder[b.severity] ?? 3)
  );

  return notifications;
}
