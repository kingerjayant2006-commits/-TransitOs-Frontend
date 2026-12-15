const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

function matchesQuery(query, fields) {
  return fields.some((field) =>
    String(field ?? "")
      .toLowerCase()
      .includes(query)
  );
}

export function searchDashboardData(data = {}, rawQuery = "") {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    return { groups: [], total: 0 };
  }

  const shipments = data.shipments || [];
  const vehicles = data.vehicles || [];
  const drivers = data.drivers || [];
  const expenses = data.expenses || [];

  const vehicleRegById = new Map(
    vehicles.map((vehicle) => [String(vehicle.id), vehicle.registration || ""])
  );

  const shipmentResults = shipments
    .filter((shipment) =>
      matchesQuery(query, [
        shipment.id,
        shipment.customer,
        shipment.origin,
        shipment.destination,
        shipment.status,
        shipment.date,
        shipment.amount,
      ])
    )
    .map((shipment) => ({
      id: `shipment-${shipment.id}`,
      category: "shipments",
      title: `${shipment.id} — ${shipment.customer}`,
      subtitle: `${shipment.origin} → ${shipment.destination} · ${shipment.status}`,
      meta: formatCurrency(shipment.amount),
      path: "/dashboard/shipments",
    }));

  const vehicleResults = vehicles
    .filter((vehicle) =>
      matchesQuery(query, [
        vehicle.registration,
        vehicle.model,
        vehicle.type,
        vehicle.driver,
        vehicle.status,
        vehicle.capacity,
      ])
    )
    .map((vehicle) => ({
      id: `vehicle-${vehicle.id}`,
      category: "vehicles",
      title: `${vehicle.registration} — ${vehicle.model}`,
      subtitle: `${vehicle.type || "Vehicle"} · ${vehicle.driver || "Unassigned"} · ${vehicle.status}`,
      meta: vehicle.capacity ? `${vehicle.capacity} t` : "",
      path: "/dashboard/vehicles",
    }));

  const driverResults = drivers
    .filter((driver) => {
      const assignedVehicle = vehicles.find(
        (vehicle) => vehicle.driver === driver.name
      );

      return matchesQuery(query, [
        driver.name,
        driver.phone,
        driver.licenseNo,
        driver.status,
        assignedVehicle?.registration,
      ]);
    })
    .map((driver) => ({
      id: `driver-${driver.id}`,
      category: "drivers",
      title: driver.name,
      subtitle: `${driver.licenseNo || driver.phone || "Registered driver"} · ${driver.status}`,
      meta: driver.status,
      path: "/dashboard/drivers",
    }));

  const expenseResults = expenses
    .filter((expense) => {
      const vehicleReg = expense.vehicleId
        ? vehicleRegById.get(String(expense.vehicleId))
        : "";

      return matchesQuery(query, [
        expense.category,
        expense.description,
        expense.date,
        expense.amount,
        vehicleReg,
      ]);
    })
    .map((expense) => {
      const vehicleReg = expense.vehicleId
        ? vehicleRegById.get(String(expense.vehicleId))
        : "";

      return {
        id: `expense-${expense.id}`,
        category: "expenses",
        title: expense.description
          ? `${expense.category} — ${expense.description}`
          : expense.category || "Expense",
        subtitle: `${vehicleReg ? `${vehicleReg} · ` : ""}${expense.date || "No date"}`,
        meta: formatCurrency(expense.amount),
        path: "/dashboard/expenses",
      };
    });

  const groups = [
    { key: "shipments", label: "Shipments", items: shipmentResults },
    { key: "vehicles", label: "Vehicles", items: vehicleResults },
    { key: "drivers", label: "Drivers", items: driverResults },
    { key: "expenses", label: "Expenses", items: expenseResults },
  ].filter((group) => group.items.length > 0);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return { groups, total };
}
