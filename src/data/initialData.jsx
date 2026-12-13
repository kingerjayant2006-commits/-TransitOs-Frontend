export const initialData = {
  shipments: [
    {
      id: "TR-1001",
      customer: "Apex Industries",
      origin: "Chandigarh",
      destination: "Delhi",
      date: "2026-11-29",
      status: "In Transit",
      amount: 18500
    },
    {
      id: "TR-1002",
      customer: "Global Traders",
      origin: "Ludhiana",
      destination: "Jaipur",
      date: "2026-11-29",
      status: "Delivered",
      amount: 24000
    },
    {
      id: "TR-1003",
      customer: "Prime Retail",
      origin: "Ambala",
      destination: "Mumbai",
      date: "2026-11-28",
      status: "Pending",
      amount: 32000
    },
    {
      id: "TR-1004",
      customer: "North Star Ltd.",
      origin: "Delhi",
      destination: "Amritsar",
      date: "2026-11-28",
      status: "Delayed",
      amount: 12000
    },
    {
      id: "TR-1005",
      customer: "Urban Supplies",
      origin: "Patiala",
      destination: "Gurugram",
      date: "2026-11-27",
      status: "Delivered",
      amount: 9500
    }
  ],


vehicles: [
  {
    id: 1,
    registration: "PB10AB1234",
    type: "Truck",
    model: "Tata 407",
    capacity: 5,
    driver: "Aman Singh",
    status: "Available"
  },
  {
    id: 2,
    registration: "HR55CD5678",
    type: "Container",
    model: "Ashok Leyland",
    capacity: 15,
    driver: "Rahul Kumar",
    status: "On Trip"
  },
  {
    id: 3,
    registration: "PB11EF9012",
    type: "Truck",
    model: "Eicher Pro",
    capacity: 10,
    driver: "Harpreet Singh",
    status: "Available"
  },
  {
    id: 4,
    registration: "DL01GH3456",
    type: "Trailer",
    model: "BharatBenz",
    capacity: 25,
    driver: "Vikram Sharma",
    status: "On Trip"
  },
  {
    id: 5,
    registration: "PB08JK7890",
    type: "Truck",
    model: "Tata LPT",
    capacity: 12,
    driver: "Unassigned",
    status: "Maintenance"
  },
  {
    id: 6,
    registration: "HR26LM2345",
    type: "Truck",
    model: "Eicher Pro",
    capacity: 10,
    driver: "Gurpreet Singh",
    status: "Available"
  }
],


  drivers: [
    { id: 1, name: "Aman Singh", status: "Available" },
    { id: 2, name: "Rahul Kumar", status: "On Trip" },
    { id: 3, name: "Harpreet Singh", status: "Available" },
    { id: 4, name: "Vikram Sharma", status: "On Trip" },
    { id: 5, name: "Gurpreet Singh", status: "Available" }
  ],

expenses: [
  {
    id: 1,
    category: "Fuel",
    description: "Diesel refill",
    amount: 18000,
    date: "2026-11-05",
    vehicleId: ""
  },
  {
    id: 2,
    category: "Maintenance",
    description: "Vehicle servicing",
    amount: 8500,
    date: "2026-11-10",
    vehicleId: ""
  },
  {
    id: 3,
    category: "Toll",
    description: "Highway toll charges",
    amount: 4200,
    date: "2026-11-15",
    vehicleId: ""
  },
  {
    id: 4,
    category: "Fuel",
    description: "Diesel refill",
    amount: 12500,
    date: "2026-11-20",
    vehicleId: ""
  }
]


};
