import type React from "react";

export const layoutStyle: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "Segoe UI, sans-serif",
  background:
    "radial-gradient(circle at top right, #e4f6ff 0%, #f4f8fb 45%, #eef2f7 100%)"
};

export const contentStyle: React.CSSProperties = {
  flex: 1,
  padding: "26px",
  boxSizing: "border-box"
};

export const headerStyle: React.CSSProperties = {
  marginBottom: "18px"
};

export const headlineStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "30px",
  color: "#123245"
};

export const descriptionStyle: React.CSSProperties = {
  marginTop: "10px",
  marginBottom: 0,
  color: "#355060",
  maxWidth: "780px",
  lineHeight: 1.45
};

export const statsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "14px",
  marginBottom: "18px"
};

export const statCardStyle: React.CSSProperties = {
  borderRadius: "12px",
  backgroundColor: "#ffffff",
  padding: "16px",
  border: "1px solid #d8e5ec",
  boxShadow: "0 8px 22px rgba(16, 44, 60, 0.08)"
};

export const statLabelStyle: React.CSSProperties = {
  margin: 0,
  color: "#4b6472",
  fontSize: "14px"
};

export const statValueStyle: React.CSSProperties = {
  display: "inline-block",
  marginTop: "8px",
  fontSize: "28px",
  color: "#123245",
  fontWeight: 700
};

export const panelStyle: React.CSSProperties = {
  marginBottom: "16px",
  borderRadius: "12px",
  border: "1px solid #d8e5ec",
  backgroundColor: "#ffffff",
  padding: "16px",
  boxShadow: "0 8px 22px rgba(16, 44, 60, 0.08)"
};

export const tableHeadingWrapStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: "10px",
  marginBottom: "12px",
  flexWrap: "wrap"
};

export const tableTitleStyle: React.CSSProperties = {
  margin: 0,
  color: "#123245"
};

export const countStyle: React.CSSProperties = {
  margin: 0,
  color: "#4b6472",
  fontSize: "14px"
};

export const searchInputStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "360px",
  padding: "8px 10px",
  borderRadius: "8px",
  border: "1px solid #bfd0db",
  marginBottom: "12px",
  fontSize: "14px",
  color: "#163343",
  backgroundColor: "#fbfdff"
};

export const tableContainerStyle: React.CSSProperties = {
  overflowX: "auto",
  borderRadius: "10px",
  border: "1px solid #d9e4eb"
};

export const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "700px"
};

export const headCellStyle: React.CSSProperties = {
  padding: "10px",
  textAlign: "left",
  fontSize: "13px",
  color: "#2e4b5c",
  borderBottom: "1px solid #d9e4eb",
  backgroundColor: "#f1f6fa"
};

export function bodyCellStyle(index: number): React.CSSProperties {
  return {
    padding: "10px",
    borderBottom: "1px solid #e6eef3",
    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9fcfe",
    fontSize: "14px",
    color: "#1f3746"
  };
}

export const emptyBoxStyle: React.CSSProperties = {
  padding: "28px 16px",
  textAlign: "center",
  color: "#4b6472"
};
