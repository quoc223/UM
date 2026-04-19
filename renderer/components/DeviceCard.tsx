import React from "react";
import type { SeedDevice } from "../../main/database/seed-data";

type Props = {
  device: SeedDevice;
  onDragStart: (e: React.DragEvent, device: SeedDevice) => void;
  onContextMenu?: (e: React.MouseEvent, device: SeedDevice) => void;
};

export function DeviceCard({ device, onDragStart, onContextMenu }: Props): JSX.Element {
  const icon = device.deviceType === "LAPTOP" ? "💻" : "🖥️";
  const userName = device.currentUser || "Trống";

  return (
    <div
      className="device-card"
      draggable
      onDragStart={e => onDragStart(e, device)}
      onContextMenu={e => onContextMenu?.(e, device)}
      title={`${device.deviceName} — ${userName}${device.secondaryUser ? `\nNgười dùng 2: ${device.secondaryUser}` : ""}\nLoại: ${device.deviceType} | User: ${device.accountName}${device.hardwareInfo ? `\n📋 ${device.hardwareInfo}` : ""}${device.suggestion ? `\n⚠️ ${device.suggestion}` : ""}`}
    >
      <span className="device-icon">{icon}</span>
      <div className="device-info">
        <span className="device-name">{device.deviceName}</span>
        <span className="device-user">{userName}</span>
      </div>
      <span className={`device-badge ${device.isInUse ? "active" : "inactive"}`} />
    </div>
  );
}
