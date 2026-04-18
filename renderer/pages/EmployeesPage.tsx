import React, { useMemo, useState } from "react";
import { useSeedTables } from "../hooks/useSeedTables";
import {
  bodyCellStyle,
  countStyle,
  emptyBoxStyle,
  headCellStyle,
  searchInputStyle,
  tableContainerStyle,
  tableHeadingWrapStyle,
  tableStyle,
  tableTitleStyle
} from "../theme/dashboardTheme";

export function EmployeesPage(): JSX.Element {
  const { employees } = useSeedTables();
  const [keyword, setKeyword] = useState("");

  const filteredEmployees = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    if (!query) {
      return employees;
    }

    return employees.filter((row) =>
      [
        row.employee_code,
        row.name,
        row.department_id,
        row.account_name,
        row.device_id ?? ""
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [employees, keyword]);

  return (
    <section>
      <div style={tableHeadingWrapStyle}>
        <h2 style={tableTitleStyle}>Danh sách nhân sự</h2>
        <p style={countStyle}>
          Đang hiển thị: {filteredEmployees.length}/{employees.length}
        </p>
      </div>
      <input
        type="text"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Tìm theo mã tài khoản, họ tên, phòng ban, mã máy"
        style={searchInputStyle}
      />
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
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((row, index) => (
                <tr key={row.employee_code}>
                  <td style={bodyCellStyle(index)}>{row.employee_code}</td>
                  <td style={bodyCellStyle(index)}>{row.name}</td>
                  <td style={bodyCellStyle(index)}>{row.department_id}</td>
                  <td style={bodyCellStyle(index)}>{row.device_id ?? "Chưa gán"}</td>
                  <td style={bodyCellStyle(index)}>
                    {row.has_accounting_software ? "Có" : "Không"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} style={emptyBoxStyle}>
                  Không tìm thấy nhân sự theo từ khóa đã nhập.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
