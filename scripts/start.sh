#!/bin/bash
# Start both servers for Nexora
cd /home/z/my-project

# Start API server in background
node scripts/api-server.mjs > /tmp/api.log 2>&1 &
API_PID=$!
echo "API server PID: $API_PID"

# Wait for API server to be ready
sleep 4

# Start static server in background  
python3 scripts/serve-static.py > /tmp/py.log 2>&1 &
STATIC_PID=$!
echo "Static server PID: $STATIC_PID"

sleep 2

# Verify
echo "Ports:"
ss -tlnp | grep '300'

# Test
echo ""
echo "Testing pages:"
for page in / /features /pricing /about /contact; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:3000$page" --max-time 5)
  echo "  $page: $code"
done

echo ""
echo "Testing API:"
csrf=$(curl -s http://localhost:3000/api/auth/csrf --max-time 5 2>/dev/null | head -c 80)
echo "  CSRF: $csrf"

echo ""
echo "Memory usage:"
ps -o pid,rss,args -p $API_PID $STATIC_PID 2>/dev/null || echo "  (some processes may have exited)"

echo ""
echo "Done! Static server on :3000, API on :3001"
