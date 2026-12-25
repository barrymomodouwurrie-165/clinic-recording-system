# Clinic backend (Django)

Django delivers the React pages in `../frontend`. Sign-in and staff accounts are real. Patients, payments and everything else still use sample data for now.

## First-time setup

Needs Python 3.12 or newer and Node.js. From the project folder:

Windows (PowerShell):

```
cd backend
py -3.13 -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python manage.py migrate
cd ..\frontend
npm install
```

Mac and Linux:

```
cd backend
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python manage.py migrate
cd ../frontend
npm install
```

## Create staff accounts

Run this once to create the first Admin. It asks for a name, a username and a password:

```
cd backend
.venv\Scripts\python manage.py add_staff admin
```

The Admin adds everyone else in the app, under Settings, Staff accounts. `add_staff doctor` and `add_staff reception` also work.

`manage.py setup_roles` creates the three roles and is safe to run again. `add_staff` runs it for you.

After 5 wrong passwords, a username is locked for 15 minutes. Resetting the password in Settings unlocks it.

For technical maintenance at `/admin/`, use `manage.py createsuperuser`. That account has no clinic role, so it cannot open the clinic pages.

## Run it while developing

Use two terminals, then open http://localhost:8000. On Mac and Linux use `.venv/bin/python`.

```
cd frontend
npm run dev:django
```

```
cd backend
.venv\Scripts\python manage.py runserver
```

`npm run dev` in `frontend` still works, but Django must also be running for sign-in.

## Run it with the built pages

One terminal, PowerShell:

```
cd frontend
npm run build:django
cd ..\backend
$env:VITE_DEV = "false"
.venv\Scripts\python manage.py runserver
```

Close that terminal afterwards, or run `Remove-Item Env:VITE_DEV`, to go back to normal.

## Tests

```
cd backend
.venv\Scripts\python manage.py test
```

Some tests load pages, so with `VITE_DEV` set to `false` run `npm run build:django` first.

## Deploy on Render

`render.yaml` in the project folder describes one web service and one PostgreSQL database, both on the free plan and for a trial with made-up data only. `build.sh` builds the pages, collects static files, runs migrations and creates the roles.

1. Push the `django-backend` branch to GitHub.
2. In Render choose New, then Blueprint, connect the repository and choose the `django-backend` branch.
3. Check the list shows `imi-clinic` and `imi-clinic-db`, then apply it.
4. When the service is live, create the first Admin from your own computer. Copy the External Database URL from the database page in Render, then in PowerShell:

```
cd backend
$env:DATABASE_URL = Read-Host "Paste the External Database URL"
.venv\Scripts\python manage.py add_staff admin
Remove-Item Env:DATABASE_URL
```

The last line matters: without it, that terminal keeps using the online database. Never commit or share the database URL.

Every push to `django-backend` deploys again. Free databases expire after 30 days, so use paid plans for real patients.
