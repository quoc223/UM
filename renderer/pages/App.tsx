import React from "react";
import { Sidebar } from "../components/Sidebar";
import { useSeedTables } from "../hooks/useSeedTables";
import { DevicesPage } from "./DevicesPage";
import { EmployeesPage } from "./EmployeesPage";

const modules = [
  "Bảng điều khiển",
  "Nhân sự",
  "Thiết bị",
  "Di dời máy",
  "Báo cáo",
  "Cài đặt"
];

export function App(): JSX.Element {
  const { devices, employees } = useSeedTables();
  const accountingUsers = employees.filter(
    (item) => item.has_accounting_software === 1
  ).length;

  return (
    <div style={layoutStyle}>
      <Sidebar items={modules} selectedItem="Bảng điều khiển" />
      <main style={contentStyle}>
        <header style={headerStyle}>
          <h1 style={headlineStyle}>Bảng điều khiển vận hành</h1>
          <p style={descriptionStyle}>
            Dữ liệu đang đọc trực tiếp từ seed nội bộ và hiển thị theo cấu trúc
            nghiệp vụ.
          </p>
        </header>

        <section style={statsGridStyle}>
          <div style={statCardStyle}>
            <p style={labelStyle}>Tổng nhân sự</p>
            <strong style={valueStyle}>{employees.length}</strong>
          </div>
          <div style={statCardStyle}>
            <p style={labelStyle}>Tổng thiết bị</p>
            <strong style={valueStyle}>{devices.length}</strong>
          </div>
          <div style={statCardStyle}>
            <p style={labelStyle}>Có phần mềm kế toán</p>
            <strong style={valueStyle}>{accountingUsers}</strong>
          </div>
        </section>

        <div style={panelStyle}>
          <EmployeesPage />
        </div>
        <div style={panelStyle}>
          <DevicesPage />
        </div>
      </main>
    </div>
  );
}

const layoutStyle: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "Segoe UI, sans-serif",
  background:
    "radial-gradient(circle at top right, #e4f6ff 0%, #f4f8fb 45%, #eef2f7 100%)"
};

const contentStyle: React.CSSProperties = {
  flex: 1,
  padding: "26px",
  boxSizing: "border-box"
};

const headerStyle: React.CSSProperties = {
  marginBottom: "18px"
};

const headlineStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "30px",
  color: "#123245"
};

const descriptionStyle: React.CSSProperties = {
  marginTop: "10px",
  marginBottom: 0,
  color: "#355060",
  maxWidth: "780px",
  lineHeight: 1.45
};

const statsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "14px",
  marginBottom: "18px"
};

const statCardStyle: React.CSSProperties = {
  borderRadius: "12px",
  backgroundColor: "#ffffff",
  padding: "16px",
  border: "1px solid #d8e5ec",
  boxShadow: "0 8px 22px rgba(16, 44, 60, 0.08)"
};

const labelStyle: React.CSSProperties = {
  margin: 0,
  color: "#4b6472",
  fontSize: "14px"
};

const valueStyle: React.CSSProperties = {
  display: "inline-block",
  marginTop: "8px",
  fontSize: "28px",
  color: "#123245",
  fontWeight: 700
};

const panelStyle: React.CSSProperties = {
  marginBottom: "16px",
  borderRadius: "12px",
  border: "1px solid #d8e5ec",
  backgroundColor: "#ffffff",
  padding: "16px",
  boxShadow: "0 8px 22px rgba(16, 44, 60, 0.08)"
};
