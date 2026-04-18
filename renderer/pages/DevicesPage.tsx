import React from "react";
import { useSeedTables } from "../hooks/useSeedTables";

export function DevicesPage(): JSX.Element {
  const { devices } = useSeedTables();

  return (
    <section>
      <div style={headingWrapStyle}>
        <h2 style={titleStyle}>Danh sách thiết bị</h2>
        <p style={countStyle}>Tổng số thiết bị: {devices.length}</p>
      </div>
      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headCellStyle}>Mã máy</th>
              <th style={headCellStyle}>Loại máy</th>
              <th style={headCellStyle}>Phòng ban</th>
              <th style={headCellStyle}>Người dùng</th>
              <th style={headCellStyle}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((row, index) => (
              <tr key={row.id}>
                <td style={bodyCellStyle(index)}>{row.id}</td>
                <td style={bodyCellStyle(index)}>{row.device_type}</td>
                <td style={bodyCellStyle(index)}>{row.department_id}</td>
                <td style={bodyCellStyle(index)}>{row.assigned_to ?? "Chưa gán"}</td>
                <td style={bodyCellStyle(index)}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const headingWrapStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: "10px",
  marginBottom: "12px"
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  color: "#123245"
};

const countStyle: React.CSSProperties = {
  margin: 0,
  color: "#4b6472",
  fontSize: "14px"
};

const tableContainerStyle: React.CSSProperties = {
  overflowX: "auto",
  borderRadius: "10px",
  border: "1px solid #d9e4eb"
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "700px"
};

const headCellStyle: React.CSSProperties = {
  padding: "10px",
  textAlign: "left",
  fontSize: "13px",
  color: "#2e4b5c",
  borderBottom: "1px solid #d9e4eb",
  backgroundColor: "#f1f6fa"
};

function bodyCellStyle(index: number): React.CSSProperties {
  return {
    padding: "10px",
    borderBottom: "1px solid #e6eef3",
    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9fcfe",
    fontSize: "14px",
    color: "#1f3746"
  };
}

const cellStyle: React.CSSProperties = {
  display: "none",
  textAlign: "left",
  fontSize: "14px"
};
