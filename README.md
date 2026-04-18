# HR Manager

Desktop app quan ly nhan su, thiet bi va quy trinh di doi may.

## Kien truc

- `main/`: Electron main process, database va service xu ly nghiep vu
- `renderer/`: React UI
- `exports/`: Tep Excel xuat ra
- `config/`: Cau hinh app

## Chay UI

1. Cai dependencies:
	- `npm install`
2. Chay UI local:
	- `npm run dev`
3. Build ban web de kiem tra:
	- `npm run build`
4. Preview ban build:
	- `npm run preview`

## Module nghiep vu

- Dashboard
- Nhan su
- Thiet bi
- Di doi may
- Bao cao
- Cai dat

## Ghi chu

Day la bo khung khoi tao theo tai lieu `plan.md`.

## Du lieu seed

- File du lieu: `main/database/seed-data.ts`
- Nguon: bang du lieu thiet bi ban cung cap (cap nhat ngay 2026-04-18)
- Ham ho tro:
	- `buildSeedDepartments(rawAssignmentRows)`
	- `buildSeedDevices(rawAssignmentRows)`
	- `buildSeedEmployees(rawAssignmentRows)`

	## Seed SQLite trong 1 lenh

	1. Cai dependencies:
		- `npm install`
	2. Tao file `database.db` va do seed:
		- `npm run seed:db`

	Script seed: `main/database/seed-sqlite.ts`
	Yeu cau: Node.js 24+ (su dung `node:sqlite`).
