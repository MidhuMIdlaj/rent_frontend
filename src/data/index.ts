import {
  Property, Tenant, Invoice, Ticket,
  RevenueDataPoint, OccupancyDataPoint, RecentPayment, DashboardTicket,
} from "../types";

export const REVENUE_DATA: RevenueDataPoint[] = [
  { month: "Jan", collected: 420000, outstanding: 48000 },
  { month: "Feb", collected: 385000, outstanding: 62000 },
  { month: "Mar", collected: 510000, outstanding: 35000 },
  { month: "Apr", collected: 475000, outstanding: 55000 },
  { month: "May", collected: 530000, outstanding: 28000 },
  { month: "Jun", collected: 495000, outstanding: 42000 },
];

export const OCC_DATA: OccupancyDataPoint[] = [
  { name: "Sunrise",  occupied: 42, vacant: 8  },
  { name: "Palm Hts", occupied: 28, vacant: 2  },
  { name: "Green V",  occupied: 15, vacant: 5  },
  { name: "Metro Pk", occupied: 38, vacant: 12 },
];

export const RECENT_PAYS: RecentPayment[] = [
  { id: "1", tenant: "Arjun Sharma", unit: "A-204", amount: 28000, date: "15 Jun", status: "paid"    },
  { id: "2", tenant: "Priya Nair",   unit: "B-101", amount: 22500, date: "14 Jun", status: "paid"    },
  { id: "3", tenant: "Rohit Verma",  unit: "C-302", amount: 35000, date: "13 Jun", status: "overdue" },
  { id: "4", tenant: "Sneha Patel",  unit: "A-105", amount: 19800, date: "12 Jun", status: "pending" },
  { id: "5", tenant: "Kiran Desai",  unit: "D-201", amount: 41000, date: "11 Jun", status: "paid"    },
];

export const TICKETS_DASH: DashboardTicket[] = [
  { id: "1", title: "AC not cooling",    unit: "B-204", priority: "high",   status: "open"        },
  { id: "2", title: "Leaking tap",       unit: "A-102", priority: "medium", status: "in_progress" },
  { id: "3", title: "Electrical fault",  unit: "C-305", priority: "urgent", status: "open"        },
  { id: "4", title: "Broken door lock",  unit: "D-101", priority: "low",    status: "resolved"    },
];

export const PROPERTIES: Property[] = [
  { id: "1", name: "Sunrise Apartments",    city: "Mumbai",    state: "MH", type: "apartment", total: 50, occupied: 42, revenue: 1260000, amenities: ["Pool", "Gym", "CCTV"]                  },
  { id: "2", name: "Palm Heights",          city: "Bangalore", state: "KA", type: "apartment", total: 30, occupied: 28, revenue:  840000, amenities: ["Gym", "Security"]                       },
  { id: "3", name: "Green Villa Estate",    city: "Pune",      state: "MH", type: "villa",     total: 20, occupied: 15, revenue:  675000, amenities: ["Pool", "Garden"]                        },
  { id: "4", name: "Metro Park Residency",  city: "Noida",     state: "UP", type: "apartment", total: 80, occupied: 72, revenue: 2160000, amenities: ["Gym", "Pool", "CCTV", "Security"]      },
  { id: "5", name: "Skyline Commercial Hub",city: "Hyderabad", state: "TS", type: "commercial",total: 12, occupied:  9, revenue:  540000, amenities: ["Parking", "CCTV"]                       },
  { id: "6", name: "Harbour Residences",    city: "Chennai",   state: "TN", type: "apartment", total: 36, occupied: 31, revenue:  930000, amenities: ["Pool", "Gym", "Intercom"]               },
];

export const TENANTS: Tenant[] = [
  { id: "1", name: "Arjun Sharma", email: "arjun@example.com", phone: "98765 43210", occupation: "Software Engineer", employer: "TCS",           police: "approved",  risk: "low",    score: 12 },
  { id: "2", name: "Priya Nair",   email: "priya@example.com", phone: "91234 56789", occupation: "Doctor",            employer: "Apollo Hospital",police: "approved",  risk: "low",    score:  8 },
  { id: "3", name: "Rohit Verma",  email: "rohit@example.com", phone: "99887 76655", occupation: "Freelancer",        employer: "—",              police: "pending",   risk: "medium", score: 62 },
  { id: "4", name: "Sneha Patel",  email: "sneha@example.com", phone: "98712 34567", occupation: "CA",                employer: "Deloitte",       police: "approved",  risk: "low",    score: 22 },
  { id: "5", name: "Kiran Desai",  email: "kiran@example.com", phone: "97654 32109", occupation: "Business Owner",    employer: "—",              police: "submitted", risk: "high",   score: 78 },
];

export const INVOICES: Invoice[] = [
  { id: "1", num: "INV-1001", tenant: "Arjun Sharma", unit: "A-204", prop: "Sunrise Apts",  month: "Jun 2025", due: "05 Jun", total: 30700, paid: 30700, balance:     0, status: "paid"    },
  { id: "2", num: "INV-1002", tenant: "Priya Nair",   unit: "B-101", prop: "Palm Heights",  month: "Jun 2025", due: "05 Jun", total: 22900, paid: 22900, balance:     0, status: "paid"    },
  { id: "3", num: "INV-1003", tenant: "Rohit Verma",  unit: "C-302", prop: "Green Villa",   month: "Jun 2025", due: "05 Jun", total: 41050, paid:     0, balance: 41050, status: "overdue" },
  { id: "4", num: "INV-1004", tenant: "Sneha Patel",  unit: "A-105", prop: "Sunrise Apts",  month: "Jun 2025", due: "10 Jun", total: 21550, paid:     0, balance: 21550, status: "pending" },
  { id: "5", num: "INV-1005", tenant: "Kiran Desai",  unit: "D-201", prop: "Metro Park",    month: "Jun 2025", due: "08 Jun", total: 45700, paid: 20000, balance: 25700, status: "partial" },
];

export const TICKETS: Ticket[] = [
  { id: "1", num: "TKT-10001", prop: "Sunrise Apartments", unit: "B-204", by: "Arjun Sharma", title: "AC not cooling properly",     cat: "HVAC",       pri: "high",   status: "open",        date: "15 Jun"                           },
  { id: "2", num: "TKT-10002", prop: "Palm Heights",       unit: "A-102", by: "Priya Nair",   title: "Leaking tap in bathroom",     cat: "Plumbing",   pri: "medium", status: "in_progress", date: "14 Jun", vendor: "QuickFix"       },
  { id: "3", num: "TKT-10003", prop: "Green Villa",        unit: "C-305", by: "Rohit Verma",  title: "Electrical fault in kitchen", cat: "Electrical", pri: "urgent", status: "open",        date: "13 Jun"                           },
  { id: "4", num: "TKT-10004", prop: "Metro Park",         unit: "D-101", by: "Sneha Patel",  title: "Broken door lock",            cat: "Carpentry",  pri: "low",    status: "resolved",    date: "12 Jun", vendor: "ProCare", rating: 5 },
  { id: "5", num: "TKT-10005", prop: "Sunrise Apartments", unit: "A-301", by: "Kiran Desai",  title: "Water heater not working",    cat: "Electrical", pri: "high",   status: "in_progress", date: "11 Jun"                           },
];
