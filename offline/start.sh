#!/bin/sh
# Offline demo, one command: starts OrbStack, the local database, the app, and
# opens the Demo account already signed in. Needs no internet once set up
# (see docs/offline-demo.md, "Fully offline with an account").
#
#   sh offline/start.sh
#
# Stop with Ctrl+C: it stops the app and the local database.
#
# Everything listens on 127.0.0.1 only. The local stack uses Supabase's
# well-known development keys and the database password "postgres", so on
# venue Wi-Fi nothing may be reachable from another device: the app is bound
# with -H, and the database runs on a Docker network whose ports bind to
# 127.0.0.1 (checked below before anything else starts).

set -e
cd "$(dirname "$0")/.."

SERVICES_OFF="studio,logflare,vector,edge-runtime,realtime,imgproxy,supavisor,postgres-meta,mailpit"
NETWORK="tryrex-offline"
APP="http://localhost:3000"

open -a OrbStack
printf "Waiting for Docker"
until docker info >/dev/null 2>&1; do printf "."; sleep 2; done
echo

docker network inspect "$NETWORK" >/dev/null 2>&1 ||
  docker network create -o com.docker.network.bridge.host_binding_ipv4=127.0.0.1 "$NETWORK" >/dev/null
supabase start --workdir offline --network-id "$NETWORK" -x "$SERVICES_OFF"

if docker ps --format '{{.Ports}}' --filter name=_offline | grep -qE '0\.0\.0\.0:|\[::\]:'; then
  echo "The local database is reachable from other devices. Run: supabase stop --workdir offline"
  echo "then start this script again."
  exit 1
fi

token=$(grep '^DEMO_LINK=' .env.local | cut -d= -f2 | cut -d: -f1)
npm start -- -H 127.0.0.1 &
app=$!
trap 'kill $app 2>/dev/null; supabase stop --workdir offline >/dev/null 2>&1' INT TERM EXIT

printf "Waiting for the app"
until curl -s -o /dev/null "$APP/"; do printf "."; sleep 1; done
echo

[ -n "$NO_OPEN" ] || open "$APP/demo/$token"
echo "Demo open. Reset any time with \"Mulai ulang demo\" in the banner. Ctrl+C stops everything."
wait $app
