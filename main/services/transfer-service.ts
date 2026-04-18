import type { DeviceTransfer } from "../models/transfer";

export class TransferService {
  listBorrowed(): DeviceTransfer[] {
    // TODO: query transfer records by status DANG_MUON.
    return [];
  }

  borrowDevice(input: Omit<DeviceTransfer, "id" | "status">): DeviceTransfer {
    // TODO: execute transaction: insert transfer + update employees + update devices.
    return {
      id: Date.now(),
      ...input,
      status: "DANG_MUON"
    };
  }

  returnDevice(transferId: number, actualReturn: string): void {
    // TODO: update transfer status to DA_TRA and set actual_return.
    void transferId;
    void actualReturn;
  }
}
