# Clinic backend (Django)

Django delivers the React pages in `../frontend`. The pages still use sample data for now.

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

`npm run dev` in `frontend` still runs the pages on their own, without Django.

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
