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

export function DevicesPage(): JSX.Element {
  const { devices } = useSeedTables();
  const [keyword, setKeyword] = useState("");

  const filteredDevices = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    if (!query) {
      return devices;
    }

    return devices.filter((row) =>
      [row.id, row.device_type, row.department_id, row.assigned_to ?? "", row.status]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [devices, keyword]);

  return (
    <section>
      <div style={tableHeadingWrapStyle}>
        <h2 style={tableTitleStyle}>Danh sách thiết bị</h2>
        <p style={countStyle}>
          Đang hiển thị: {filteredDevices.length}/{devices.length}
        </p>
      </div>
      <input
        type="text"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Tìm theo mã máy, loại, phòng ban, người dùng, trạng thái"
        style={searchInputStyle}
      />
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
            {filteredDevices.length > 0 ? (
              filteredDevices.map((row, index) => (
                <tr key={row.id}>
                  <td style={bodyCellStyle(index)}>{row.id}</td>
                  <td style={bodyCellStyle(index)}>{row.device_type}</td>
                  <td style={bodyCellStyle(index)}>{row.department_id}</td>
                  <td style={bodyCellStyle(index)}>{row.assigned_to ?? "Chưa gán"}</td>
                  <td style={bodyCellStyle(index)}>{row.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} style={emptyBoxStyle}>
                  Không tìm thấy thiết bị theo từ khóa đã nhập.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
