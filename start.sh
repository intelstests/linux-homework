#!/bin/bash
echo "Starting exercise servers (note: you still need npm install mysql2 where needed)..."
cd "$(dirname "$0")"/exercise || exit
node exercise02.js &
node exercise12.js &
node exercise14.js &
echo "Started demo servers in background (exercise02, exercise12, exercise14)."
