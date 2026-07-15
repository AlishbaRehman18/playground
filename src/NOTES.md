# NOTES.md — What shadcn/ui handled that I missed

After installing shadcn/ui and inspecting the source for `Dialog` and `Tabs`, I found several gaps between my implementation and theirs.

## 1. Focus restoration & inert background content
- **shadcn** sets `aria-hidden="true"` or uses `inert` on the background content so screen readers cannot interact with it.
- My modal only traps keyboard focus but does **not** hide background content from assistive tech.

## 2. More robust focus trapping
- **shadcn** uses a dedicated `FocusScope` utility that:
  - Handles nested modals
  - Prevents focus from leaving even during React re-renders
- My version manually cycles focus and would break if the DOM changed.

## 3. Tabs: roving tabindex pattern
- **shadcn** ensures only the active tab is in the tab order (`tabIndex=0`).
- I implemented this, but shadcn also:
  - Moves focus *after* arrow navigation (I only changed state)
  - Handles Home/End keys per WAI-ARIA spec

## 4. ARIA attributes and labeling
- **shadcn** adds `aria-labelledby` linking tab buttons to tab panels.
- My version only sets `role="tabpanel"` without the required label association.

## 5. Escape key handling inside portals
- **shadcn** mounts dialogs in a portal and ensures Escape closes the correct dialog.
- My modal is inline and would break if nested inside other focusable containers.

## Summary
I met the basic ARIA patterns, but shadcn/ui implements:
- More complete keyboard support
- More resilient focus management
- Better screen reader semantics
- More robust handling of nested or dynamic UI

These differences show why understanding the patterns matters before relying on AI or libraries.
