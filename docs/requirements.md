<!-- docs/requirements.md -->
# Requirements

Source: the Warm Up Exercise Brief, "To-Do List Web App" (Dec 9, 2026): https://docs.google.com/document/d/1K1d0M4CAGJPE7cC6kz0zIwJjwKbTID6myBD7BNDvBkI/edit?tab=t.0

Rules from the brief: a feature that exists in code but does not work on the live URL counts as missing, so tick an item only after it is verified on the live URL. Each ID maps to one GitHub issue titled with that ID.

## Authentication

- [ ] AUTH-1 A new user can sign up with an email (or username) and password.
- [ ] AUTH-2 A registered user can log in and log out.
- [ ] AUTH-3 The session persists across page refreshes until logout or expiry.
- [ ] AUTH-4 Signed-out visitors cannot see or reach any list data; they are sent to the login page.
- [ ] AUTH-5 Login and sign-up show clear errors for wrong credentials, duplicate accounts and empty fields.

## Lists

- [ ] LIST-1 A logged-in user can create a list with a name.
- [ ] LIST-2 The user can rename a list.
- [ ] LIST-3 The user can delete a list, with a confirmation step.
- [ ] LIST-4 The user sees all of their own lists, and only their own.

## Items

- [ ] ITEM-1 The user can add an item to a list.
- [ ] ITEM-2 The user can edit an item's text.
- [ ] ITEM-3 The user can mark an item done and not done again.
- [ ] ITEM-4 Done items are visibly different from open items.
- [ ] ITEM-5 The user can delete an item.
- [ ] ITEM-6 Each list shows how many items are open.

## Data

- [ ] DATA-1 All lists and items are stored on the server, not only in the browser.
- [ ] DATA-2 A user who logs in from a different browser or device sees the same lists and items.
- [ ] DATA-3 One user can never read or change another user's data, including by editing URLs or API requests.

## Deployment and technical

- [x] DEP-1 The app is live on a public HTTPS URL that opens without installing anything.
- [ ] DEP-2 The app stays up through the judging period.
- [ ] SEC-1 Passwords are never stored in plain text.
- [ ] SEC-2 Secrets and API keys are kept out of the repository.
- [x] SEC-3 All traffic is over HTTPS.
- [ ] UX-1 The app is usable on a phone screen and a desktop browser.
- [ ] UX-2 A first-time user can sign up, create a list and tick off an item without instructions.
- [ ] REP-1 Another developer can run the app locally by following the README.

## Deliverables

- [ ] SUB-1 Live URL of the deployed app.
- [ ] SUB-2 Repository link, shared with the judges if private.
- [ ] SUB-3 README covering what was built, stack and hosting, how to run it locally, and known issues.
- [ ] SUB-4 Test account (email and password) with at least one list and a mix of done and open items.
- [ ] SUB-5 Optional: demo video of at most 3 minutes.

## Stretch goals

Only after every item above works.

- [ ] STR-1 Due dates on items, with overdue items highlighted.
- [ ] STR-2 Reorder items by drag and drop.
- [ ] STR-3 Filter a list by All, Open and Done; "clear completed" button.
- [ ] STR-4 Password reset by email, or sign-in with Google or GitHub.
- [ ] STR-5 Share a list with another user.
- [ ] STR-6 Automated tests that run on every push (CI).
- [ ] STR-7 Accessibility: full keyboard use and screen-reader labels.
- [ ] STR-8 Dark mode.