#!/bin/sh
# Offline demo, one command: starts OrbStack, the local database, the app, and
# opens the Demo account already signed in. Needs no internet once set up
# (see docs/offline-demo.md, "Fully offline with an account").
#
#   sh offline/start.sh
#
# Stop with Ctrl+C. The database keeps running; `supabase stop --workdir offline`
# stops it too.

set -e
cd "$(dirname "$0")/.."

SERVICES_OFF="studio,logflare,vector,edge-runtime,realtime,imgproxy,supavisor,postgres-meta,mailpit"

open -a OrbStack
printf "Waiting for Docker"
until docker info >/dev/null 2>&1; do printf "."; sleep 2; done
echo

supabase start --workdir offline -x "$SERVICES_OFF"

token=$(grep '^DEMO_LINK=' .env.local | cut -d= -f2 | cut -d: -f1)
npm start &
app=$!
trap 'kill $app 2>/dev/null' INT TERM EXIT

printf "Waiting for the app"
until curl -s -o /dev/null http://localhost:3000/; do printf "."; sleep 1; done
echo

[ -n "$NO_OPEN" ] || open "http://localhost:3000/demo/$token"
echo "Demo open. Reset any time with \"Mulai ulang demo\" in the banner. Ctrl+C stops the app."
wait $app
