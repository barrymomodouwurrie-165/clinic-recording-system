#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

python -m pip install -r requirements.txt

if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 22 ? 0 : 1)' 2>/dev/null; then
  python -m pip install nodeenv==1.12.0
  python -m nodeenv --prebuilt --node="${NODE_VERSION:-24.4.1}" --force ../.node
  export PATH="$(cd ../.node/bin && pwd):$PATH"
fi

(cd ../frontend && npm ci --include=dev && npm run build:django)

python manage.py collectstatic --noinput
python manage.py migrate --noinput
python manage.py setup_roles
