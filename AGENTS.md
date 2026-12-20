# Architecture rules

- Keep JD evidence scoring and safe CV edit rules in the pure `_shared/jd-evidence.ts` module; production scoring, rescans and regression tests must share the same rules to avoid contradictory scores.
- Treat job descriptions as requirement sources, never as evidence of candidate experience; optimised CVs apply validated edits to the original CV so unsupported job requirements cannot become candidate claims.
- Initialise only the selected Google Tag Manager container once through `src/lib/analytics.ts` after explicit consent; manage measurement IDs and navigation tracking in that container, never add a separate Google Analytics loader or manual route page views, to prevent duplicate tracking.
