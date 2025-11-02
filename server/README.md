Server API (PHP + MySQL)

1. Create the database and schema (MySQL/MariaDB):

```sql
CREATE DATABASE school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school;
-- then run the contents of schema.sql
```

2. Configure DB credentials via environment variables or edit `config.php` defaults:
- DB_HOST, DB_NAME, DB_USER, DB_PASS

3. Start PHP built-in server from the `server` folder:

For PowerShell (Windows):

```powershell
cd server
php -S 127.0.0.1:8000
```

Endpoints:
- GET /api/students.php -> { students: [...] }
- POST /api/toggle_absence.php (JSON body) -> { success: true }
