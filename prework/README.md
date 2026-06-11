# opencode Workshop — Pre-work

Complete this at least three days before the session. It takes roughly 30 minutes. The session is a hands-on lab; if your environment is not working at the start, you will not be able to follow the exercises. Report any failures in **#workshop-help** before the day so we can resolve them in advance.

---

## Requirements

- A machine where you have permission to install CLI tools.
- Node.js 20 or later, npm, and git.
- An **opencode Go** subscription (the team's standard model provider — set up in step 2; $5 for the first month, then $10/month).
- A terminal you are comfortable working in.

---

## Steps

### 1. Install opencode
Install opencode using the official instructions for your operating system, then confirm it is on your PATH:
```bash
opencode --version
```
A version number confirms a successful install.

### 2. Subscribe to opencode Go and connect it
The team standardizes on **opencode Go**, a fixed-price subscription that gives every model the workshop uses.

1. Create an account / sign in at the opencode Zen console: https://opencode.ai/zen
2. Subscribe to **Go** ($5 first month, $10/month — raise billing questions in **#workshop-help**).
3. Copy your API key from the console.
4. Connect it to the CLI:
```bash
cd ~          # any directory works for this check
opencode      # opens the interactive interface
```
Inside the interface, run `/connect`, select **opencode**, and paste your API key. (Alternatively, `opencode auth login` from the shell does the same.)

Confirm it works: run `/models` and check that `opencode-go/...` models are listed, then send the message `reply with the single word: ready` and confirm you get a response. Exit with `/exit`.

You do not need to choose a model yourself — the workshop repository pins the models we use (MiniMax M2.7 for building, GLM-5.1 for planning) in its `opencode.json`.

If the connection fails, the usual causes are an inactive Go subscription, a mistyped API key, or a proxy/VPN blocking the provider. Note the exact error when reporting.

### 3. Clone the workshop repository
```bash
git clone https://github.com/sanghante/workshop.git opencode-workshop
cd opencode-workshop
npm install
npm test
```
All tests should pass on a clean clone. The suite is intentionally small. If `npm install` or `npm test` errors, that is a setup issue to report rather than something to debug yourself.

### 4. Run the verification script
From inside the repository:
```bash
bash prework/verify-setup.sh
```
It checks Node, npm, git, and opencode versions, confirms your opencode Go credential is in place, confirms dependencies are installed, and runs the test suite. Copy the final summary block it prints into **#workshop-help**. This is how we confirm everyone is ready and catch problems early.

### 5. Confirm opencode can read the repository
```bash
cd opencode-workshop
opencode
```
Ask: `Explain what this project does in two sentences.` A correct, repo-specific answer confirms the agent can read your files and reach the model. Paste the answer into **#workshop-help**, then exit with `/exit`.

---

## If your local environment will not work

A cloud-based fallback (Codespaces / devcontainer) is available. If you cannot get a working local setup after the steps above, request access in **#workshop-help** and we will provide a hosted environment so you can participate fully.

## On the day, bring

- A charged laptop and charger.
- The repository cloned, with `npm test` passing.
- The verification summary already posted (step 4).

## Reporting problems

When something fails, include in **#workshop-help**: the step number, the exact command, the full error output, and your operating system. That is enough for us to diagnose most issues before the session.
