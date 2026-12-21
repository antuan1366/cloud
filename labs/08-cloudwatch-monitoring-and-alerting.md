# Lab 08 — CloudWatch Monitoring and Alerting

## Objective
- Monitor the ShopSphere EC2 application node and RDS database.
- Build a CloudWatch dashboard and configure an actionable CPU alarm.
- Route alarm notifications through Amazon SNS email.

## Environment
- AWS Region: `eu-north-1` (Europe/Stockholm).
- EC2 instance: `shopsphere-web-02`.
- RDS database: ShopSphere PostgreSQL, private, Single-AZ.
- CloudWatch dashboard: `ShopSphere-Monitoring`.

## Implementation
- Reviewed EC2 metrics: CPU utilization, network traffic, disk operations, and status checks.
- Reviewed RDS metrics: CPU utilization, database connections, freeable memory, free storage, IOPS, and latency.
- Created dashboard widget for EC2 `CPUUtilization`.
- Created dashboard widget for RDS `DatabaseConnections`.
- Created dashboard widget for RDS `FreeStorageSpace`.
- Created alarm `ShopSphere-EC2-High-CPU` on EC2 `CPUUtilization`.
- Alarm statistic: `Average`; period: 5 minutes.
- Alarm threshold: greater than 80% for two consecutive evaluation periods.
- Missing data treatment: treat missing data as missing.
- Alarm action configured for the In alarm state only.
- Created SNS Standard topic `ShopSphere-Alerts`.
- Added an email subscription and confirmed the subscription.
- Connected the Standard topic to the CloudWatch alarm.
- An accidental FIFO topic, `ShopSphere-Alerts.fifo`, was deleted.

## Validation and limitations
- Dashboard widgets were visible and saved.
- Alarm initially entered `INSUFFICIENT_DATA`, then changed to `OK` after metric data became available.
- SNS email subscription status was confirmed.
- Alarm action was checked and the Standard SNS topic was selected.
- End-to-end email delivery from an actual alarm transition was not tested.
- Default EC2 metrics do not provide guest OS memory or filesystem utilization.
- CloudWatch Agent and detailed guest-level metrics were not installed or enabled.
- No CloudWatch Logs configuration was added in this lab.

## Cost and cleanup
- CloudWatch dashboards and alarms may incur charges beyond applicable free usage.
- SNS usage is pay-as-you-go; email-only low-volume use was selected, with no SMS.
- Review account usage and billing where account access permits.
- Delete unused dashboards, alarms, SNS topics, subscriptions, and log groups when no longer needed.
- No credentials, subscription endpoints, or other secrets are recorded in this document.
