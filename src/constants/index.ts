export const ROLE_REDIRECTS: Record<string, string> = {
  customer: "/customer",
  mechanic: "/mechanic",
  manager: "/manager",
  admin: "/admin",
};

export const ROLES = {
  CUSTOMER: "customer",
  MECHANIC: "mechanic",
  MANAGER: "manager",
  ADMIN: "admin",
} as const;

export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

export const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  in_progress: "bg-orange-100 text-orange-800 border-orange-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

export const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00",
];

export const SERVICE_CATEGORIES = [
  "General Service",
  "Oil & Fluids",
  "Brakes",
  "Tyres & Wheels",
  "Engine",
  "Electrical",
  "AC & Cooling",
  "Body & Paint",
];