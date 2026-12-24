<!-- docs/testing.md -->
# Testing

All tests run on the contributor's own machine before a pull request is opened. Test commands are added to this file when a test runner is introduced.

## Manual isolation checklist (DATA-3, AUTH-4)

Use two accounts, A and B, in two different browser profiles.

- [ ] Signed out: opening the lists page redirects to the login page.
- [ ] Signed out: a direct request to any data endpoint is rejected.
- [ ] A creates a list and items. B's list page does not show them.
- [ ] B opens A's list URL: result is not found.
- [ ] B sends a request that edits or deletes A's list: rejected, A's data unchanged.
- [ ] B sends a request that adds, edits, toggles or deletes an item in A's list: rejected, A's data unchanged.
- [ ] Deleting a list removes its items.
- [ ] A logs in from a second browser and sees the same lists and items (DATA-2).

## Per-feature checks

Each pull request lists how to verify its feature in the pull request template. Re-run the checks that touch data access whenever a query changes.

## Evidence

Record the date and result of each full isolation run in `docs/HANDOFF.md`.

## STR-2 — Reorder items by drag and drop

- [ ] Create a list with at least three items and drag the last item to the top.
- [ ] Confirm the visual order changes immediately and the saved order remains after a page refresh.
- [ ] Use the up/down controls to move an item; confirm the same persistence.
- [ ] Add a new item after reordering; confirm it appears at the end.
- [ ] Edit, complete, reopen and delete items after reordering; confirm each operation still works.
- [ ] Repeat with two lists; confirm reordering one list does not affect the other.
- [ ] Sign in as a second user and verify that user cannot reorder the first user's items.
- [ ] Submit malformed, duplicate, missing and foreign item IDs to the reorder action; confirm the request is rejected without changing the list.
- [ ] Verify drag-and-drop and the up/down controls on a phone-sized viewport and desktop.
