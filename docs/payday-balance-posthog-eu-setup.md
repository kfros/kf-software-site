# Payday Balance Calculator — PostHog Cloud EU Setup, Privacy & Dashboard Guide

This document defines the production setup, privacy controls, deletion workflow, and dashboard configuration for `/tools/payday-balance/` (`schema_version: 3`, `tool: payday_balance`).

---

## 1. Verified PostHog Cloud EU Project & Privacy Settings

- **Project Name:** `Payday Balance`
- **Project ID:** `356654` (`https://eu.posthog.com/project/356654/settings/project-details`)
- **Region & Plan:** EU Cloud (`https://eu.i.posthog.com`), Free plan
- **Capture Endpoint:** `https://eu.i.posthog.com/i/v0/e/`
- **Verified Privacy & Collection Settings (checked on 2026-11-18):**
  - `timezone`: `UTC`
  - `discard_client_ip_data`: `true`
  - `geoip_transformation_enabled`: `false`
  - `cookieless_server_hash_mode`: `0` (disabled)
  - `autocapture_opt_out`: `true`
  - `session_recording_opt_in`: `false`
  - `heatmaps_opt_in`: `false`
  - `surveys_opt_in`: `false`
  - `autocapture_exceptions_opt_in`: `false`
  - `autocapture_web_vitals_opt_in`: `false`
  - `capture_console_log_opt_in`: `false`
  - `capture_performance_opt_in`: `false`
  - `capture_dead_clicks`: `false`
- **Configured Event Retention vs. Browser Identifier Expiry:**
  - **Server-side event retention:** Configured in PostHog EU to **3 months** (`configured_project_months: 3`). Cleanup runs once per month, so older events are removed during monthly cleanup and some may remain for approximately one additional month.
  - **Browser identifier expiry:** The optional local browser identifier (`cash_timing_metrics_browser_v3` in `localStorage`) expires separately after a fixed **90 days** from creation.
  - **Exact user-facing disclosure:**
    > Usage events are kept in PostHog EU for three months. Older events are removed during monthly cleanup, so some may remain for about one additional month. The optional browser identifier expires separately after 90 days.

---

## 2. Public Token & Build Environment Configuration

- **Environment variables (`.env.local`, git-ignored):**
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_TOKEN=<phc_PUBLIC_PROJECT_TOKEN>` (public write-only project token from `Settings > Project > General > Project token & ID`; never use a personal `phx_` secret key).
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false` (set to `true` only for the verified production export after live smoke and deletion verification pass).
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false` (must remain `false` in production; set to `true` only during a controlled local static-export smoke test, and never in the deployed `out/` artifact).
- **Rollback instruction:**
  - Because Next.js static export (`output: "export"`) inlines `NEXT_PUBLIC_POSTHOG_PAYDAY_*` at build time, changing environment variables on Hostido alone does not alter the already-built static bundle.
  - To disable measurement after deployment: set `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false` in `.env.local`, run `npm run build`, and re-upload `out/`.

---

## 3. Stopping Measurement & Deleting Event History

1. **Client-side Stop (`Stop usage measurement`):**
   - Clicking **Stop usage measurement** in the calculator immediately aborts any in-flight request, deletes `cash_timing_metrics_browser_v3` (tracking UUID and `first_source`) from `localStorage`, and sets `cash_timing_metrics_consent_v3 = "rejected"` across open tabs.
   - Stopping measurement or clearing browser storage does **not** automatically erase events already received by PostHog EU.
   - For the remainder of the current page view, the stopped UUID remains visible in page memory so the visitor can click **Copy usage reference** to include their UUID in a manual deletion request via `/privacy-policy/` (`contact@kf-software.com`).
2. **Server-side Event Deletion & Test Exclusion Workflow:**
   - Because events are ingested with `$process_person_profile: false` (personless events), deleting a person profile without deleting its underlying events is insufficient.
   - **Test exclusion:** Exclude exact synthetic smoke-test `distinct_id` UUIDs from all product insights (`distinct_id NOT IN ('<SMOKE_UUID_1>', ...)`).
   - **Targeted deletion:** Verify targeted deletion of personless events by `distinct_id` in PostHog EU (or via PostHog EU support/admin workflow) and confirm via an unfiltered query after asynchronous deletion completes. Never embed a personal/secret API key (`phx_...`) in the frontend.

---

## 4. Dashboard Specification & Formulas

Create a dashboard named **Payday Balance Calculator — v3 Usage & Retention** in PostHog EU project `356654`.

### Global Filters (applied to all insights)
- `properties.schema_version = 3`
- `properties.tool = 'payday_balance'`
- Project timezone: **UTC**
- Exclude synthetic test UUIDs: `distinct_id NOT IN (...)`

### View 1: Acquisition (`calculator_visit`)
- **Event:** `calculator_visit`
- **Aggregation:** `Count(DISTINCT distinct_id)` (consenting browsers, not person profiles)
- **Breakdowns:**
  1. By `properties.visit_source` (current session source)
  2. By `properties.first_source` (initial consented acquisition source)
  3. By `properties.campaign` and `properties.content` (`p01`, `p02`, `p03`, `none`)

### View 2: Activation (Intersection of Visited & Calculated Browsers)
Activation rate is the intersection of browsers that both visited and completed an own calculation in the selected period divided by browsers that visited in that period (display both absolute counts alongside the percentage):

```sql
WITH
  visited AS (
    SELECT DISTINCT distinct_id
    FROM events
    WHERE event = 'calculator_visit'
      AND properties.schema_version = 3
      AND properties.tool = 'payday_balance'
  ),
  calculated AS (
    SELECT DISTINCT distinct_id
    FROM events
    WHERE event = 'own_calculation_completed'
      AND properties.schema_version = 3
      AND properties.tool = 'payday_balance'
  )
SELECT
  count(v.distinct_id) AS visited_browsers,
  countIf(c.distinct_id != '') AS activated_visited_browsers,
  if(
    count(v.distinct_id) > 0,
    round((countIf(c.distinct_id != '') * 100.0) / count(v.distinct_id), 2),
    null
  ) AS activation_pct
FROM visited v
LEFT JOIN calculated c ON v.distinct_id = c.distinct_id
```

### View 3: Calculations (`own` vs `example`)
- **Series A:** `own_calculation_completed` — Total explicit valid own submits AND `Count(DISTINCT distinct_id)`.
- **Series B:** `example_calculation_completed` — Total explicit example submits AND `Count(DISTINCT distinct_id)` (reported separately; never counted toward activation or retention).

### View 4: Useful Return (Later UTC Day Own Calculation)
- **Definition:** A browser (`distinct_id`) whose earliest `own_calculation_completed` UTC date is `activation_day = toDate(min(timestamp))` and that has at least one `own_calculation_completed` event with `toDate(timestamp) > activation_day`.
- Same-day repeat submits and later `calculator_visit` events without `own_calculation_completed` do **not** count as useful returns.

### View 5: Cohort Retention Windows (Days 1–7, 8–14, 15–30)
Only mature cohorts whose full window has elapsed by the last complete UTC day (`yesterday()`) are included in each window's denominator:

```sql
WITH
  yesterday() AS cutoff_day,
  browser_own_days AS (
    SELECT
      distinct_id,
      any(properties.first_source) AS first_source,
      min(toDate(timestamp)) AS activation_day,
      groupUniqArray(toDate(timestamp)) AS own_days
    FROM events
    WHERE event = 'own_calculation_completed'
      AND properties.schema_version = 3
      AND properties.tool = 'payday_balance'
      AND toDate(timestamp) <= cutoff_day
    GROUP BY distinct_id
  )
SELECT
  activation_day,
  first_source,
  countIf(dateDiff('day', activation_day, cutoff_day) >= 7) AS eligible_1_7,
  countIf(
    dateDiff('day', activation_day, cutoff_day) >= 7
    AND arrayExists(d -> dateDiff('day', activation_day, d) BETWEEN 1 AND 7, own_days)
  ) AS returned_1_7,
  countIf(dateDiff('day', activation_day, cutoff_day) >= 14) AS eligible_8_14,
  countIf(
    dateDiff('day', activation_day, cutoff_day) >= 14
    AND arrayExists(d -> dateDiff('day', activation_day, d) BETWEEN 8 AND 14, own_days)
  ) AS returned_8_14,
  countIf(dateDiff('day', activation_day, cutoff_day) >= 30) AS eligible_15_30,
  countIf(
    dateDiff('day', activation_day, cutoff_day) >= 30
    AND arrayExists(d -> dateDiff('day', activation_day, d) BETWEEN 15 AND 30, own_days)
  ) AS returned_15_30
FROM browser_own_days
GROUP BY activation_day, first_source
ORDER BY activation_day ASC, first_source ASC
```
