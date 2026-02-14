#!/bin/bash
set -e

# Backend
cd /root/autotech/autostacks/backend
source venv/bin/activate
python manage.py migrate --noinput
python manage.py collectstatic --noinput
systemctl restart autostacks-backend

# Frontend
cd /root/autotech/autostacks/frontend
npm run build
rm -rf /var/www/autostacks/*
cp -r dist/* /var/www/autostacks/

systemctl reload nginx

echo "Deployment complete for Autostacks.com"
