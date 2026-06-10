#!/usr/bin/env bash
# opencode Workshop — setup verification
# Run from inside the cloned workshop repo:  bash prework/verify-setup.sh
# Non-fatal: it reports everything, then prints a summary you can paste into #workshop-help.

set -u

GREEN=$'\033[0;32m'; RED=$'\033[0;31m'; YELLOW=$'\033[1;33m'; NC=$'\033[0m'
pass=0; fail=0; warn=0
summary=""

check() {
  # check "Label" "command" [min_hint]
  local label="$1"; shift
  if out=$("$@" 2>&1); then
    printf "%s✓%s %-22s %s\n" "$GREEN" "$NC" "$label" "$(echo "$out" | head -n1)"
    summary+="✓ $label: $(echo "$out" | head -n1)\n"
    pass=$((pass+1))
  else
    printf "%s✗%s %-22s NOT FOUND or errored\n" "$RED" "$NC" "$label"
    summary+="✗ $label: MISSING\n"
    fail=$((fail+1))
  fi
}

echo "── opencode workshop setup check ───────────────────────"

check "Node"      node --version
check "npm"       npm --version
check "git"       git --version
check "opencode"  opencode --version

# opencode credentials present? (opencode Go is connected via /connect or `opencode auth login`)
AUTH_FILE="${HOME}/.local/share/opencode/auth.json"
if [ -f "$AUTH_FILE" ] && grep -q "opencode" "$AUTH_FILE" 2>/dev/null; then
  printf "%s✓%s %-22s credential found\n" "$GREEN" "$NC" "opencode Go auth"
  summary+="✓ opencode Go auth: credential found\n"
  pass=$((pass+1))
elif [ -f "$AUTH_FILE" ]; then
  printf "%s!%s %-22s auth.json exists but no opencode entry — run /connect (pre-work step 2)\n" "$YELLOW" "$NC" "opencode Go auth"
  summary+="! opencode Go auth: no opencode entry in auth.json\n"
  warn=$((warn+1))
else
  printf "%s✗%s %-22s not connected — complete pre-work step 2 (/connect)\n" "$RED" "$NC" "opencode Go auth"
  summary+="✗ opencode Go auth: not connected\n"
  fail=$((fail+1))
fi

# Node major version >= 20 recommended
if command -v node >/dev/null 2>&1; then
  major=$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo 0)
  if [ "$major" -ge 20 ] 2>/dev/null; then
    printf "%s✓%s %-22s major v%s\n" "$GREEN" "$NC" "Node >= 20" "$major"
  else
    printf "%s!%s %-22s found v%s (20+ recommended)\n" "$YELLOW" "$NC" "Node >= 20" "$major"
    summary+="! Node version: v$major (20+ recommended)\n"
    warn=$((warn+1))
  fi
fi

# Repo deps installed?
if [ -d "node_modules" ]; then
  printf "%s✓%s %-22s present\n" "$GREEN" "$NC" "node_modules"
  summary+="✓ node_modules: present\n"
  pass=$((pass+1))
else
  printf "%s✗%s %-22s missing — run 'npm install'\n" "$RED" "$NC" "node_modules"
  summary+="✗ node_modules: missing (run npm install)\n"
  fail=$((fail+1))
fi

# Tests green?
echo "── running 'npm test' (this may take a moment) ─────────"
if npm test >/tmp/ws_test.log 2>&1; then
  printf "%s✓%s %-22s tests pass\n" "$GREEN" "$NC" "npm test"
  summary+="✓ npm test: pass\n"
  pass=$((pass+1))
else
  printf "%s✗%s %-22s tests failed — see /tmp/ws_test.log\n" "$RED" "$NC" "npm test"
  summary+="✗ npm test: FAILED (tail below)\n"
  tail -n 15 /tmp/ws_test.log
  fail=$((fail+1))
fi

echo
echo "── SUMMARY (paste this into #workshop-help) ────────────"
printf "%b" "$summary"
echo "Totals: ${pass} ok / ${warn} warn / ${fail} fail"
if [ "$fail" -eq 0 ]; then
  echo "${GREEN}You're ready for the workshop. 🎉${NC}"
else
  echo "${RED}Some checks failed — please report in #workshop-help before the session.${NC}"
fi
