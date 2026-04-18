import React from "react";
import { useSeedTables } from "../hooks/useSeedTables";

export function EmployeesPage(): JSX.Element {
  const { employees } = useSeedTables();

  return (
    <section>
      <div style={headingWrapStyle}>
        <h2 style={titleStyle}>Danh sách nhân sự</h2>
        <p style={countStyle}>Tổng số bản ghi: {employees.length}</p>
      </div>
      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headCellStyle}>Mã tài khoản</th>
              <th style={headCellStyle}>Họ tên</th>
              <th style={headCellStyle}>Phòng ban</th>
              <th style={headCellStyle}>Mã máy</th>
              <th style={headCellStyle}>Phần mềm kế toán</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((row, index) => (
              <tr key={row.employee_code}>
                <td style={bodyCellStyle(index)}>{row.employee_code}</td>
                <td style={bodyCellStyle(index)}>{row.name}</td>
                <td style={bodyCellStyle(index)}>{row.department_id}</td>
                <td style={bodyCellStyle(index)}>{row.device_id ?? "Chưa gán"}</td>
                <td style={bodyCellStyle(index)}>
                  {row.has_accounting_software ? "Có" : "Không"}
                </td>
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
