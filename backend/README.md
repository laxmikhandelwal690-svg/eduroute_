# EDUROUTE Go API

The backend is a Go HTTP service using MySQL, JWT, and bcrypt. It preserves the existing frontend API contract on port `5000`.

## Local run

```powershell
$env:MYSQL_PASSWORD = "eduroute_dev_password"
go run .
```

Supported configuration includes `PORT`, `MYSQL_URL` or `MYSQL_HOST`/`MYSQL_PORT`/`MYSQL_USER`/`MYSQL_PASSWORD`/`MYSQL_DATABASE`, `JWT_SECRET`, `CORS_ORIGIN`, and `ADMIN_SECRET`.

## Student learning profile API

The authenticated student endpoint stores a learner's class, board, stream, favorite subjects, and pinned features in MySQL (one profile per student account). It is scoped to the student in the verified JWT; clients cannot choose another user's ID.

- `GET /api/student/learning-profile` — returns the signed-in student's profile or `data: null` if not set.
- `PUT /api/student/learning-profile` — validates supported classes, board/stream requirements, and preference list sizes before saving.

The web client synchronizes this profile when an API is configured and continues to use account-keyed local storage when the backend is unavailable.

Set `SEED_DATA=true` for one startup to reset and load the sample catalog data, then restart normally.

## Checks

```powershell
go test ./...
go vet ./...
```
