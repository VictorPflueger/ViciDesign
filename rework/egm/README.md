# EGM review rounds

egm-review-loop on the three documents of Task 22 (G30), with the configuration the brief confirms: the full file as the target each time; DESIGN.md and the Vici skill reviewed by egm-comprehension and egm-codebase-details against the re-implementation standard, the migration guide by egm-comprehension and egm-implementation-readiness against the implementation-readiness standard; the context `src/tokens/tokens.json`, `dist/` and `DESIGN.md`. "Auto accept" answers each decision gate. The loop converges after two consecutive clean rounds (no Blocker or Major left unsettled), at most five.

One file per document and round. REWORK.md's EGM table carries every Blocker and Major with its status, and the nits left open.

From round 3 the reviewers are read-only, with no shell and no way to write: the main session records each report here as it comes back, merged per subject, before any fix.
