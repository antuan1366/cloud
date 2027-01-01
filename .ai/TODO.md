> **Active sequence:** Follow [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) for the current ShopSphere learning order. The older P1–P8 backlog below is historical context and may contain superseded architecture/timing. Do not follow it where it conflicts with the active roadmap or the user's latest decisions.

## Current ShopSphere progress — 2027-01-01

The P1–P8 checklist below is a legacy proposal and is not the active execution plan. Use `LEARNING_ROADMAP.md` and `STATE.md` for current verified progress.

- [x] Labs 1–3 documented and completed.
- [~] Lab 4 security baseline inspection documented; deeper hardening deferred.
- [x] Lab 5 custom VPC/network foundations documented.
- [x] Lab 6 custom-VPC EC2 and private Single-AZ RDS deployment documented.
- [x] Lab 7 private S3 bucket baseline documented.
- [x] Lab 8 CloudWatch dashboard, alarm, and SNS subscription documented; real alarm-triggered email delivery remains untested.
- [x] Lab 9 second EC2 node and ALB target health/failover exercise documented.
- [x] Lab 10 ALB HTTPS listener and HTTP redirect documented; certificate is self-signed and ALB-to-target traffic is HTTP.
- [x] Lab 11 separate EC2 IAM roles and S3 prefix permissions documented; Server A successful GetObject from the application prefix remains untested.
- [x] Lab 12: S3 Versioning and Object Recovery — hands-on exercise completed; exact cleanup of all test versions/delete markers not independently verified.
- [x] Lab 13: EBS Snapshot and EC2 Recovery — recovery validated; user later reported cleanup complete (exact old resource IDs not independently rechecked in this session).
- [x] Lab 14: EC2-to-S3 File Backup and Cross-AZ Recovery — Server A uploaded to private S3; Server B restored the archive and validated file hashes. Dedicated lab record still needs backfilling.
- [x] Lab 15: EC2 Replacement Using an AMI Across Availability Zones — Server C launched from Server B's root-volume AMI, connected through SSM, passed Docker/local HTTP checks, became Healthy behind ALB, and replaced Server A. Temporary AMI and snapshot were deleted.
- [x] Lab 16: Amazon EFS and NFS Shared Storage — regional EFS mounted on Server B and Server C with NFSv4.1; shared read/write test passed. User reports EFS deletion and client-side mount cleanup complete (not independently verified).
- [~] Lab 17: AWS Backup Centralized Protection — on-demand EC2 backup and Recovery Point verified; restore blocked by IAM service-role setup. Deferred to end of course; user reports all Lab 17 configuration removed.
- [ ] Lab 18: CloudTrail and Account Activity Auditing — next; begin with read-only Event History inspection.
- [ ] Backfill dedicated 20–40-line documentation for Lab 14.
- [ ] Revisit Lab 17 at the end of the course and complete restore validation using a dedicated AWS Backup service role.

# Task Backlog

Status: [ ] not started, [~] in progress, [x] verified complete, [!] blocked. Mark complete only when acceptance criteria are met.

## P0 — Account safety and existing resources
- [ ] Recheck AWS credit balance, expiry, eligible services, terms, and current usage.
- [ ] Check billing visibility, budgets/alerts, and account permissions.
- [ ] Inspect existing resources in relevant Regions, especially the previous Terraform-managed EC2 lab.
- [ ] Decide whether to retain or remove the previous lab; obtain explicit approval before deletion.
- [ ] Confirm Region and secure administration access.

## P1 — Day 1: VPC and segmentation
- [ ] Create one VPC after cost review and approval.
- [ ] Create public, application, database, and management subnets across two AZs.
- [ ] Configure Internet Gateway and route tables.
- [ ] Create Security Groups for ALB, app EC2, RDS, and Windows management.
- [ ] Create/test NACLs; account for stateless return traffic and ephemeral ports.
- [ ] Record subnet, route table, and access matrix.
- Acceptance: intended traffic works; RDS and app are not directly exposed to the internet.

## P2 — Day 2: Docker application
- [ ] Launch one Linux EC2 t3.medium after cost approval.
- [ ] Install Docker and deploy two application containers.
- [ ] Deploy HAProxy or Traefik as a containerized load balancer (choose one).
- [ ] Configure health checks and test request distribution.
- [ ] Stop one app container and verify remaining behavior.
- Acceptance: app served through Docker proxy; host-level HA limitation documented.

## P3 — Day 3: Amazon RDS and S3
- [ ] Create DB subnet group across private DB subnets in two AZs.
- [ ] Deploy one private Single-AZ PostgreSQL RDS instance after cost approval.
- [ ] Disable public accessibility and enable encryption.
- [ ] Restrict DB ingress to the application Security Group/source.
- [ ] Configure app DB connection with dedicated least-privilege user.
- [ ] Create private S3 bucket; configure encryption, access policy, optional versioning.
- [ ] Test denied access and object recovery.
- Acceptance: app connects to RDS; unauthorized access fails; S3 remains private.

## P4 — Day 4: Microsoft Remote Desktop Services
- [ ] Review Windows EC2 pricing and Microsoft RDS CAL/licensing requirements.
- [ ] Choose secure access to private Windows host; never expose RDP to all sources.
- [ ] Launch one Windows Server EC2 after cost approval.
- [ ] Configure minimum Microsoft RDS role(s) needed for learning.
- [ ] Review Windows security/session logs.
- Acceptance: authorized administration works; unauthorized RDP fails; single-server limitations documented.

## P5 — Day 5: ALB, WAF, firewalling
- [ ] Review ALB/WAF pricing before deployment.
- [ ] Create temporary ALB in two public subnets.
- [ ] Register app EC2 target and configure health checks.
- [ ] Attach AWS WAF Web ACL and selected managed rules.
- [ ] Test safe representative SQLi/XSS requests and inspect metrics/logs.
- [ ] Compare F5 Advanced WAF and FortiWeb conceptually; no licensed appliance deployment without separate approval.
- [ ] Explain AWS Network Firewall/FortiGate-VM placement and cost.
- Acceptance: ALB health and WAF behavior verified; no HA claim from one target.

## P6 — Day 6: monitoring, assessment, cleanup
- [ ] Review CloudTrail Event History and CloudWatch.
- [ ] Review GuardDuty, Security Hub, and Inspector pricing before activation.
- [ ] Run Prowler/Checkov/Trivy only after scope, permissions, and cost review.
- [ ] Review IAM, network access, encryption, S3 policy, and public exposure.
- [ ] Save non-sensitive evidence.
- [ ] Delete temporary ALB/WAF and other unused resources.
- [ ] Stop/delete compute and database resources according to data-retention decision.
- [ ] Verify EBS, snapshots, public IPv4, load balancers, NAT, RDS, and other billable resources in all relevant Regions.
- [ ] Recheck billing/credits after usage data updates.
- Acceptance: no unintended lab resources remain; findings and final cost observations recorded.

## P7 — Cloud infrastructure auditing learning track
See [.ai/CLOUD_AUDIT_LEARNING_PLAN.md](CLOUD_AUDIT_LEARNING_PLAN.md).

- [ ] Define an authorized assessment scope and rules of engagement.
- [ ] Build an AWS asset inventory and current-state architecture/data-flow diagram.
- [ ] Review IAM, network exposure, data protection, logging/monitoring, vulnerability management, configuration, backup/recovery, incident response, and resilience.
- [ ] Select relevant CIS AWS Foundations Benchmark and AWS Well-Architected checks.
- [ ] Map selected technical controls to relevant NIST, ISO/IEC 27001, and SOC 2 Trust Services Criteria topics without claiming equivalence.
- [ ] Collect sanitized evidence and maintain an evidence index.
- [ ] Create a risk-rated findings register with practical remediation.
- [ ] Remediate selected findings in the lab and retest.
- [ ] Produce a technical cloud security assessment report.
- Acceptance: assessment is scoped, evidence-backed, reproducible, risk-prioritized, and clear about limitations.

## Cost and safety gates
- Before every potentially billable action, explain current price assumptions, runtime, storage/network dependencies, ongoing charges, and cleanup.
- Obtain explicit user approval before creating or enabling paid resources.
- Do not assume USD 120 credit covers all services.
- Avoid NAT Gateway and AWS Network Firewall in the base lab unless separately approved.
- Do not commit credentials, private keys, DB passwords, tokens, or sensitive logs.
- AWS infrastructure is Console-first in this iteration.
- No Nginx, DB replication/DBA HA, or claim of host HA from multiple containers on one EC2.
- Only audit environments with explicit authorization; keep evidence secure and sanitized.
- Do not claim authority to issue SOC 2 reports or formal independent attestation.

## P8 — EC2 security, disk monitoring, and email automation
See [.ai/EC2_SECURITY_MONITORING_PRACTICE_PLAN.md](EC2_SECURITY_MONITORING_PRACTICE_PLAN.md).

- [ ] Review one authorized EC2 instance, OS, attached volumes/filesystems, public exposure, Security Groups, NACLs, and instance profile.
- [ ] Harden SSH/administration, local firewall, listening services, OS patch state, and inbound rules.
- [ ] Configure a least-privilege EC2 IAM role for CloudWatch Agent publishing.
- [ ] Install/configure CloudWatch Agent on one Linux instance; validate memory and per-filesystem metrics against OS-native values.
- [ ] Build a CloudWatch dashboard for CPU, network, memory, and disk.
- [ ] Configure 80% warning and 90% critical disk alarms; confirm SNS email subscription and test notifications.
- [ ] Build a scheduled daily/weekly report, provisionally EventBridge + Lambda + SNS, with per-server/per-filesystem total, used, available, utilization, and timestamp.
- [ ] Handle multiple filesystems, missing metrics, stopped instances, and partial failures.
- [ ] Save sanitized hardening, dashboard, alarm, report, and retest evidence.
- Acceptance: the test host is hardened; metrics reconcile with OS values; dashboard is readable; threshold email alerts work; scheduled storage report is accurate and reproducible.

Cost gate: CloudWatch custom metrics, alarms, dashboards, logs, SNS, Lambda, EventBridge, EC2, EBS, and public IPv4 may incur charges. Estimate before deployment and obtain explicit approval.
