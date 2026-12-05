# Runwaykeeper website

Serve this static site from the root of the `main` branch on GitHub Pages at
`runwaykeeper.com`. The `CNAME` file records the custom domain. Set the domain
in Pages settings and verify HTTPS after DNS is configured.

Both forms POST JSON to the Runwaykeeper waitlist Worker. The Worker stores
the email, signup time, source and consent version in Cloudflare D1. If the
deployed Worker uses a different hostname, update both form endpoints, the
`connect-src` policy in both pages and the workflow's health URL before
publishing.

The site check validates punctuation and local HTML links on push and pull
request. The health job sends a GET to the Worker's `/health` at 07:15 UTC
daily and on manual dispatch, and fails unless it receives HTTP 200. The
repository owner should enable email notifications for failed Actions runs
and be the user who sets the schedule. [GitHub notification routing](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs).
