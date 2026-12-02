# Wellness tools: changes and manual checks

## Changes
- WordSearch: server and first client render use the fixed seed 20261203; random seeds only happen in click handlers. The generator no longer uses a Math.random-style comparator sort for extra words (replaced with a seeded Fisher-Yates shuffle).
- WordSearch pointer handling: cells found with document.elementFromPoint (data-r/data-c) with a geometry fallback over gaps, pointer capture kept, current selection kept in a ref so pointerup never sees stale state, touch-action none on the grid. Keyboard selection unchanged.
- WordSearch mobile size: below 640px the grid bleeds to the viewport edge with 1px gaps and no side border, giving about 28.7px cells at 360px (was about 24px). The grid stays 12 columns because MINDFULNESS (11 letters) cannot fit in 10.
- Gratitude journal and mood check-in: after a delete, focus moves to the next entry's delete button (previous if it was last, otherwise the history heading); an aria-live status says "Entry deleted." or "Check-in deleted."
- Storage hooks (src/lib/storage.ts, useToday) already use useSyncExternalStore with server snapshots; no change needed. Quiz and Myth vs Fact only call Math.random inside click handlers.

## Manual checks
1. Open /mind-and-wellness/word-search with the console open on a fresh load: no React error #418.
2. Immediately drag across a word on the first attempt: it should register.
3. Resize to 360px wide: grid has no horizontal scroll; measure a cell (about 28px).
4. Keyboard: Tab to grid, arrows, Enter on first and last letter.
5. Add 3 gratitude entries and mood check-ins, delete the middle one: focus lands on the next entry's delete button; delete the last: focus goes to the previous one; delete the only one: focus goes to the heading.
