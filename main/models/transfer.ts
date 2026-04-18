export type TransferStatus = "DANG_MUON" | "DA_TRA";

export type DeviceTransfer = {
  id: number;
  deviceId: string;
  fromAccount?: string;
  fromDeptId?: string;
  fromUser?: string;
  toAccount?: string;
  toDeptId?: string;
  toUser?: string;
  transferDate: string;
  expectedReturn?: string;
  actualReturn?: string;
  reason?: string;
  transferredBy?: string;
  status: TransferStatus;
  notes?: string;
};
