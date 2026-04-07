export const formatDate = (dateStr) => {
  if (!dateStr || dateStr === "—") return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
};

export const statusColor = (status) => {
  const map = {
    "delivered":         { bg: "#dcfce7", color: "#16a34a" },
    "in transit":        { bg: "#dbeafe", color: "#1d4ed8" },
    "processing":        { bg: "#fef9c3", color: "#a16207" },
    "shipped":           { bg: "#e0f2fe", color: "#0369a1" },
    "out for delivery":  { bg: "#ffedd5", color: "#c2410c" },
    "on hold":           { bg: "#f3f4f6", color: "#6b7280" },
    "cancelled":         { bg: "#fee2e2", color: "#dc2626" },
  };
  return map[status?.toLowerCase()] || { bg: "#f3f4f6", color: "#374151" };
};

export const truncate = (str, n = 30) =>
  str?.length > n ? str.slice(0, n) + "…" : str;
