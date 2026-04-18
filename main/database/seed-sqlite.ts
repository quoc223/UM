import { existsSync, readFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  buildSeedDepartments,
  buildSeedDevices,
  buildSeedEmployees,
  rawAssignmentRows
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

  const departments = buildSeedDepartments(rawAssignmentRows);
  const devices = buildSeedDevices(rawAssignmentRows);
  const employees = buildSeedEmployees(rawAssignmentRows);

  const insertDepartment = db.prepare(`INSERT INTO departments (id, name) VALUES (?, ?)`);

  const insertDevice = db.prepare(
    `
      INSERT INTO devices (
        id,
        device_name,
        device_type,
        purchase_date,
        department_id,
        assigned_to,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `
  );

  const insertEmployee = db.prepare(
    `
      INSERT INTO employees (
        employee_code,
        name,
        department_id,
        position,
        device_id,
        account_name,
        has_accounting_software,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `
  );

  db.exec("BEGIN TRANSACTION");
  try {
    for (const department of departments) {
      insertDepartment.run(department.id, department.name);
    }

    for (const device of devices) {
      insertDevice.run(
        device.id,
        device.device_name,
        device.device_type,
        device.purchase_date,
        device.department_id,
        device.assigned_to ?? null,
        device.status
      );
    }

    for (const employee of employees) {
      insertEmployee.run(
        employee.employee_code,
        employee.name,
        employee.department_id,
        employee.position,
        employee.device_id ?? null,
        employee.account_name,
        employee.has_accounting_software,
        employee.created_at,
        employee.updated_at
      )
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  db.close();

  console.log(`Seed completed: ${dbPath}`);
  console.log(`Departments: ${departments.length}`);
  console.log(`Devices: ${devices.length}`);
  console.log(`Employees: ${employees.length}`);
}

seedDatabase();
