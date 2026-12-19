#!/usr/bin/env bash
# scripts/seed-issues.sh
set -euo pipefail

gh label create ux --color 0052CC --force >/dev/null

existing="$(gh issue list --state all --limit 200 --json title --jq '.[].title')"

create() {
  local id="$1" label="$2" text="$3"
  if printf '%s\n' "$existing" | grep -q "^req: ${id} "; then
    echo "skip ${id}"
    return
  fi
  gh issue create \
    --title "req: ${id} ${text}" \
    --label "$label" \
    --body "Requirement ${id} from docs/requirements.md.

Acceptance: ${text}

Done when this works on the live URL and the box is ticked in docs/requirements.md."
  echo "created ${id}"
}

create AUTH-1 auth "A new user can sign up with an email (or username) and password."
create AUTH-2 auth "A registered user can log in and log out."
create AUTH-3 auth "The session persists across page refreshes until logout or expiry."
create AUTH-4 auth "Signed-out visitors cannot see or reach any list data; they are sent to the login page."
create AUTH-5 auth "Login and sign-up show clear errors for wrong credentials, duplicate accounts and empty fields."

create LIST-1 lists "A logged-in user can create a list with a name."
create LIST-2 lists "The user can rename a list."
create LIST-3 lists "The user can delete a list, with a confirmation step."
create LIST-4 lists "The user sees all of their own lists, and only their own."

create ITEM-1 items "The user can add an item to a list."
create ITEM-2 items "The user can edit an item's text."
create ITEM-3 items "The user can mark an item done and not done again."
create ITEM-4 items "Done items are visibly different from open items."
create ITEM-5 items "The user can delete an item."
create ITEM-6 items "Each list shows how many items are open."

create DATA-1 lists "All lists and items are stored on the server, not only in the browser."
create DATA-2 lists "A user who logs in from a different browser or device sees the same lists and items."
create DATA-3 auth "One user can never read or change another user's data, including by editing URLs or API requests."

create DEP-1 deploy "The app is live on a public HTTPS URL that opens without installing anything."
create DEP-2 deploy "The app stays up through the judging period."
create SEC-1 auth "Passwords are never stored in plain text."
create SEC-2 deploy "Secrets and API keys are kept out of the repository."
create SEC-3 deploy "All traffic is over HTTPS."
create UX-1 ux "The app is usable on a phone screen and a desktop browser."
create UX-2 ux "A first-time user can sign up, create a list and tick off an item without instructions."
create REP-1 docs "Another developer can run the app locally by following the README."

create SUB-1 deploy "Live URL of the deployed app."
create SUB-2 docs "Repository link, shared with the judges if private."
create SUB-3 docs "README covering what was built, stack and hosting, how to run it locally, and known issues."
create SUB-4 docs "Test account (email and password) with at least one list and a mix of done and open items."
create SUB-5 docs "Optional: demo video of at most 3 minutes."

create STR-1 stretch "Due dates on items, with overdue items highlighted."
create STR-2 stretch "Reorder items by drag and drop."
create STR-3 stretch "Filter a list by All, Open and Done; clear completed button."
create STR-4 stretch "Password reset by email, or sign-in with Google or GitHub."
create STR-5 stretch "Share a list with another user."
create STR-6 stretch "Automated tests that run on every push (CI)."
create STR-7 stretch "Accessibility: full keyboard use and screen-reader labels."
create STR-8 stretch "Dark mode."