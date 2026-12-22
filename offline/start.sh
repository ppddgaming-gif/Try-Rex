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

# From here on, any exit (Ctrl+C, an error, a failed check) stops the app and
# the database, so nothing is left running in a state we didn't check.
app=""
trap '[ -n "$app" ] && kill $app 2>/dev/null; supabase stop --workdir offline >/dev/null 2>&1' INT TERM EXIT

# The network must bind published ports to 127.0.0.1; recreate it if not.
binding=$(docker network inspect -f '{{index .Options "com.docker.network.bridge.host_binding_ipv4"}}' "$NETWORK" 2>/dev/null || true)
if [ "$binding" != "127.0.0.1" ]; then
  supabase stop --workdir offline >/dev/null 2>&1 || true
  docker network rm "$NETWORK" >/dev/null 2>&1 || true
  docker network create -o com.docker.network.bridge.host_binding_ipv4=127.0.0.1 "$NETWORK" >/dev/null
fi
supabase start --workdir offline --network-id "$NETWORK" -x "$SERVICES_OFF"

# Fail closed: a docker error aborts (set -e), and a public port stops everything.
ports=$(docker ps --filter name=_offline --format '{{.Ports}}')
if [ -z "$ports" ] || printf '%s\n' "$ports" | grep -qE '0\.0\.0\.0:|\[::\]:'; then
  echo "The local database is not bound to this Mac only. Stopped it; start this script again."
  exit 1
fi

token=$(grep '^DEMO_LINK=' .env.local | cut -d= -f2 | cut -d: -f1)
npm start -- -H 127.0.0.1 &
app=$!

printf "Waiting for the app"
until curl -s -o /dev/null "$APP/"; do printf "."; sleep 1; done
echo

[ -n "$NO_OPEN" ] || open "$APP/demo/$token"
echo "Demo open. Reset any time with \"Mulai ulang demo\" in the banner. Ctrl+C stops everything."
wait $app
