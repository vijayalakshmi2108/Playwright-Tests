# Bug Report

## Title
DTE Task "Threads" Dropdown Fails to Load — 500 Internal Server Error

## Severity
High (Blocker for DTE task configuration)

## Component
Data Orchestrator → Flow Editor → DTE Task Configuration

## Environment
Mingle CI Portal — DORDEVTEST_DEM tenant

---

## Description
When editing a Data Transformation Engine (DTE) task inside the Flow Editor, the "Threads" dropdown never loads any options. The root cause is a backend API failure — the request that fetches available threads returns a **500 Internal Server Error**. Because of this, users cannot select a thread, which completely blocks DTE task configuration.

---

## Steps to Reproduce
1. Log in to the application and navigate to **Data Orchestrator**.
2. Go to the **Flows** page.
3. Import an existing flow or create a new one.
4. Open the flow in the **Flow Editor**.
5. Add a **Data Transformation Engine (DTE)** task to the flow.
6. Click the **Edit (pencil) icon** on the DTE task.
7. In the configuration panel, look at the **"Threads"** dropdown field.
8. Open browser DevTools → **Network** tab and observe the API call.

## Expected Result
- The "Threads" dropdown populates with available thread options.
- The API returns **200 OK** with valid thread data.
- User can select a thread and continue configuring the task.

## Actual Result
- The "Threads" dropdown is **empty** — no options appear.
- The API call returns: **500 Internal Server Error**
  ```json
  {
    "StatusCode": "INTERNAL_SERVER_ERROR",
    "message": "500 Internal Server Error on GET request ..."
  }
  ```
- Multiple failed "threads" requests are visible in the Network tab.
- DTE task configuration is **completely blocked**.

---

## Impact
Users cannot configure any DTE task that requires a thread selection. This blocks flow creation and editing workflows that depend on DTE tasks.

## Suggested Investigation
- Check the backend service handling the `/threads` GET endpoint for errors or misconfigurations.
- Verify the service is running and accessible from the application environment.
- Review server logs around the time of the 500 response for stack traces or dependency failures.
