import React from "react";

type SidebarProps = {
  items: string[];
  selectedItem?: string;
  onSelect?: (item: string) => void;
};

export function Sidebar({ items, selectedItem, onSelect }: SidebarProps): JSX.Element {
  return (
    <aside style={sidebarStyle}>
      <h2 style={titleStyle}>HR Manager</h2>
      <p style={subtitleStyle}>Quản lý nội bộ</p>
      <ul style={listStyle}>
        {items.map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => onSelect?.(item)}
              style={item === selectedItem ? activeItemStyle : itemStyle}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const sidebarStyle: React.CSSProperties = {
  width: "250px",
  minHeight: "100vh",
  padding: "24px 18px",
  background: "linear-gradient(180deg, #0f2d40 0%, #0a1c27 100%)",
  color: "#f3fbff",
  boxSizing: "border-box"
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "22px",
  fontWeight: 700,
  letterSpacing: "0.2px"
};

const subtitleStyle: React.CSSProperties = {
  margin: "8px 0 18px",
  fontSize: "13px",
  color: "#bed7e5"
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "flex",
  flexDirection: "column",
  gap: "8px"
};

const itemStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "10px",
  color: "#d9ecf6",
  fontSize: "14px",
  fontWeight: 500,
  backgroundColor: "rgba(255, 255, 255, 0.06)",
  border: "1px solid transparent",
  textAlign: "left",
  cursor: "pointer"
};

const activeItemStyle: React.CSSProperties = {
  ...itemStyle,
  color: "#0a1c27",
  backgroundColor: "#8fe3ff"
};
