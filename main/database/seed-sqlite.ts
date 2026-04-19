import { existsSync, readFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  buildSeedAccounts,
  buildSeedDevices,
  buildSeedEmployees,
  buildSampleTransfers,
  rawAssignmentRows,
  DEPARTMENTS,
} from "./seed-data";

const projectRoot = process.cwd();
const dbPath = join(projectRoot, "database.db");
const schemaPath = join(projectRoot, "main", "database", "schema.sql");

function seedDatabase(): void {
  if (existsSync(dbPath)) {
    unlinkSync(dbPath);
  }

  const db = new DatabaseSync(dbPath);
  const schemaSql = readFileSync(schemaPath, "utf-8");
  db.exec(schemaSql);

  const accounts = buildSeedAccounts(rawAssignmentRows);
  const devices = buildSeedDevices(rawAssignmentRows);
  const employees = buildSeedEmployees(rawAssignmentRows);
  const transfers = buildSampleTransfers();

  const insertDepartment = db.prepare('INSERT INTO departments (id, name, "group", color) VALUES (?, ?, ?, ?)');
  const insertAccount = db.prepare("INSERT INTO accounts VALUES (?, ?, ?, ?, ?)");
  const insertDevice = db.prepare("INSERT INTO devices VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  const insertEmployee = db.prepare("INSERT INTO employees VALUES (?, ?, ?, ?)");
  const insertTransfer = db.prepare(
    "INSERT INTO transfers (device_id, from_dept, to_dept, from_user, to_user, date, note) VALUES (?, ?, ?, ?, ?, ?, ?)",
  );

  db.exec("BEGIN TRANSACTION");
  try {
    for (const department of DEPARTMENTS) {
      insertDepartment.run(department.id, department.name, department.group, department.color);
    }

    for (const account of accounts) {
      insertAccount.run(
        account.id,
        account.departmentCode,
        account.assignedDevice,
        account.assignedUser,
        account.isActive ? 1 : 0,
      );
    }

    for (const device of devices) {
      insertDevice.run(
        device.id,
        device.deviceName,
        device.deviceType,
        device.accountName || null,
        device.secondaryUser,
        device.snapshotDate,
        device.hardwareInfo,
        device.suggestion,
      );
    }

    for (const employee of employees) {
      insertEmployee.run(
        employee.employeeCode,
        employee.name,
        employee.departmentCode,
        employee.accountName || null,
      );
    }

    for (const transfer of transfers) {
      insertTransfer.run(
        transfer.deviceId,
        transfer.fromDept,
        transfer.toDept,
        transfer.fromUser,
        transfer.toUser,
        transfer.date,
        transfer.note,
      );
    }

    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  db.close();
  console.log(`Seed completed: ${dbPath}`);
  console.log(
    `Departments: ${DEPARTMENTS.length}, Devices: ${devices.length}, Employees: ${employees.length}, Accounts: ${accounts.length}`,
  );
}

seedDatabase();
