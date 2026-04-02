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
    "Delivered":        { bg: "#dcfce7", color: "#16a34a" },
    "In Transit":       { bg: "#dbeafe", color: "#1d4ed8" },
    "Processing":       { bg: "#fef9c3", color: "#a16207" },
    "Out for Delivery": { bg: "#ffedd5", color: "#c2410c" },
    "Cancelled":        { bg: "#fee2e2", color: "#dc2626" },
    "On Hold":          { bg: "#f3f4f6", color: "#6b7280" },
  };
  return map[status] || { bg: "#f3f4f6", color: "#374151" };
};

export const truncate = (str, n = 30) =>
  str?.length > n ? str.slice(0, n) + "…" : str;
