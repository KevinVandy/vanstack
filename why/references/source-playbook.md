# Source playbooks

The why skill spawns one investigator per available evidence category, each reading a single source-specific playbook below. The playbooks are concrete examples for common MCPs; adapt them for a different MCP in the same category.

- Source control history: [`code-archaeology.md`](./sources/code-archaeology.md). Documents git, `gh`.
- Issue tracker: [`github-issues.md`](./sources/github-issues.md). Documents GitHub Issues.
- Long-form documents: [`notion.md`](./sources/notion.md). Documents Notion (adapt for Confluence, Google Docs, Coda).
- Real-time team chat: [`slack.md`](./sources/slack.md). Documents Slack (adapt for Discord, Microsoft Teams, Mattermost).
- Infrastructure observability: [`datadog.md`](./sources/datadog.md). Documents Datadog (adapt for New Relic, Honeycomb, Grafana, Splunk).
- Error / exception tracking: [`sentry.md`](./sources/sentry.md). Documents Sentry (adapt for Rollbar, Bugsnag, Airbrake).
- Product analytics warehouse: [`databricks.md`](./sources/databricks.md). Documents Databricks SQL (adapt for Snowflake, BigQuery, ClickHouse, dbt).

Cross-cutting:

- [`incident-postmortem.md`](./sources/incident-postmortem.md). Add this if the target code looks defensive (null checks, retry, timeout, rate limit, feature flag, egress guard, OOM handler).
