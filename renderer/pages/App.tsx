import React, { useMemo, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { useSeedTables } from "../hooks/useSeedTables";
import {
  contentStyle,
  descriptionStyle,
  headerStyle,
  headlineStyle,
  layoutStyle,
  panelStyle,
  statCardStyle,
  statLabelStyle,
  statsGridStyle,
  statValueStyle
} from "../theme/dashboardTheme";
import { DevicesPage } from "./DevicesPage";
import { EmployeesPage } from "./EmployeesPage";

const modules = [
  "Bảng điều khiển",
  "Nhân sự",
  "Thiết bị",
  "Di dời máy",
  "Báo cáo",
  "Cài đặt"
] as const;

type ModuleName = (typeof modules)[number];

export function App(): JSX.Element {
  const [activeModule, setActiveModule] = useState<ModuleName>("Bảng điều khiển");
  const { devices, employees } = useSeedTables();
  const accountingUsers = employees.filter(
    (item) => item.has_accounting_software === 1
  ).length;
  const unassignedDevices = devices.filter((item) => !item.assigned_to).length;

  const content = useMemo(() => {
    if (activeModule === "Nhân sự") {
      return (
        <div style={panelStyle}>
          <EmployeesPage />
        </div>
      );
    }

    if (activeModule === "Thiết bị") {
      return (
        <div style={panelStyle}>
          <DevicesPage />
        </div>
      );
    }

    if (activeModule === "Bảng điều khiển") {
      return (
        <>
          <section style={statsGridStyle}>
            <div style={statCardStyle}>
              <p style={statLabelStyle}>Tổng nhân sự</p>
              <strong style={statValueStyle}>{employees.length}</strong>
            </div>
            <div style={statCardStyle}>
              <p style={statLabelStyle}>Tổng thiết bị</p>
              <strong style={statValueStyle}>{devices.length}</strong>
            </div>
            <div style={statCardStyle}>
              <p style={statLabelStyle}>Có phần mềm kế toán</p>
              <strong style={statValueStyle}>{accountingUsers}</strong>
            </div>
            <div style={statCardStyle}>
              <p style={statLabelStyle}>Thiết bị chưa gán</p>
              <strong style={statValueStyle}>{unassignedDevices}</strong>
            </div>
          </section>
          <div style={panelStyle}>
            <EmployeesPage />
          </div>
          <div style={panelStyle}>
            <DevicesPage />
          </div>
        </>
      );
    }

    return (
      <div style={panelStyle}>
        <h2 style={{ marginTop: 0 }}>{activeModule}</h2>
        <p style={{ marginBottom: 0, color: "#4b6472" }}>
          Màn hình đang được hoàn thiện. Dữ liệu nền đã sẵn sàng để triển khai
          tiếp nghiệp vụ chi tiết.
        </p>
      </div>
    );
  }, [
    accountingUsers,
    activeModule,
    devices.length,
    employees.length,
    unassignedDevices
  ]);

  return (
    <div style={layoutStyle}>
      <Sidebar
        items={[...modules]}
        selectedItem={activeModule}
        onSelect={(item) => setActiveModule(item as ModuleName)}
      />
      <main style={contentStyle}>
        <header style={headerStyle}>
          <h1 style={headlineStyle}>{activeModule}</h1>
          <p style={descriptionStyle}>
            Dữ liệu đang đọc trực tiếp từ seed nội bộ và hiển thị theo cấu trúc
            nghiệp vụ.
          </p>
        </header>

        {content}
      </main>
    </div>
  );
}
