## 2026-12-28 — Completed Lab 13 EBS recovery validation and planned S3 cross-AZ file recovery
- Added `labs/13-ebs-snapshot-and-ec2-recovery.md` with the verified EBS volume, snapshot, mount, file-loss simulation, and recovery steps.
- Recorded successful read-back of both test files from a recovery volume created from the completed EBS snapshot.
- Documented that the recovery volume was not attached to Server B and that copying recovered files back to the original volume was skipped.
- Recorded cleanup as pending for two 2 GiB test volumes and one snapshot; the two 8 GiB EC2 root volumes must remain untouched.
- Updated the roadmap, state, session handoff, and TODO to reflect Labs 12–13 and set Lab 14 to EC2-to-S3 file backup and cross-AZ recovery.
- No AWS resources were created, modified, or deleted by this documentation update.

## 2026-12-27 — Backfilled ShopSphere lab documentation and current state
- Added dedicated 20–40-line records for Lab 4 (partial inspection), Lab 5 (custom VPC), Lab 6 (EC2 and private RDS), Lab 7 (private S3), Lab 9 (second EC2 and ALB), Lab 10 (ALB HTTPS/redirect), and Lab 11 (IAM roles and EC2-to-S3 permissions).
- Preserved Lab 4 as a partial security-baseline inspection; deferred hardening is not represented as completed.
- Recorded Lab 8's untested end-to-end alarm email delivery and Lab 11's untested successful Server A GetObject operation.
- Updated LEARNING_ROADMAP, STATE, SESSION, and TODO to reflect the current architecture and completed Lab 11.
- Set Scenario 12 — S3 Versioning and Object Recovery as the next learning objective.
- No AWS resources were created, modified, or deleted by this documentation update.

## 2026-12-19 — Consolidated active AWS learning roadmap
- Added .ai/LEARNING_ROADMAP.md with verified Labs 1–5, the next ShopSphere application deployment, private Single-AZ RDS, CloudWatch monitoring, second application node and ALB, and a later AWS security review.
- Added follow-on modules for S3, WAF, CloudTrail/cloud auditing, Windows Server, Terraform, Ansible, containers, serverless, reliability, advanced networking, FinOps, and AI-assisted operations.
- Clarified that the current custom VPC has one public subnet and two private DB subnets; no application EC2 or RDS has yet been launched in it.
- Updated README, START_HERE, STATE, and SESSION to use the new roadmap as the active sequence and distinguish it from the older six-day proposal.
- Reaffirmed the user's decision to prioritize AWS learning and defer detailed host hardening.
- No AWS resources were created, changed, or deleted.



## 2026-12-19 — Expanded ShopSphere roadmap with S3, SNS, and Lambda
- Added a dedicated S3 storage stage before monitoring, covering private access, encryption, versioning, lifecycle, and object recovery.
- Clarified that CloudWatch Dashboards visualize AWS metrics; S3 can host static dashboard files or store exported data but does not itself provide CloudWatch metric dashboards.
- Added SNS email notifications to the CloudWatch alarm stage.
- Added a later Lambda/event-driven learning module using S3 events or EventBridge schedules, with optional SNS notification; API Gateway, SQS, and Step Functions remain requirement-driven follow-ons.
- Preserved the agreed order: first app node, Single-AZ RDS, S3, CloudWatch/SNS, second app node and ALB, then AWS security review.
- No AWS resources were created, modified, or deleted.

# Changelog

## 2026-11-04 — Added cloud infrastructure auditing curriculum
- Added .ai/CLOUD_AUDIT_LEARNING_PLAN.md with a structured AWS technical audit curriculum.
- Covered assessment scope and authorization, asset discovery, IAM, network security, data protection, logging, vulnerability management, configuration, backup/recovery, incident response, and resilience.
- Added framework mapping guidance for CIS AWS Foundations Benchmark, AWS Well-Architected, NIST, ISO/IEC 27001, and relevant SOC 2 Trust Services Criteria.
- Added evidence handling, risk-rated findings, remediation, retesting, and technical reporting exercises.
- Clarified that the curriculum does not authorize the learner to issue SOC 2 reports or act as an independent CPA auditor.
- Updated README, PROJECT, TODO, and SESSION documentation.
- User decided not to apply for the discussed SOC 2/DevSecOps Upwork job.
- No AWS resources were created or changed.

## 2026-10-31 — Six-day Console-first lab redesign
- Replaced the initial one-host web/database concept with a proposed one-VPC architecture using public, application, database, and management security zones across two AZs.
- Switched infrastructure deployment for this iteration to the AWS Management Console; Terraform/AWS CLI are not used for deployment.
- Removed Nginx.
- Planned one Linux EC2 with Docker: two application containers and one HAProxy or Traefik container.
- Clarified that container load balancing on one EC2 is not host-level or AZ-level HA.
- Added one private Single-AZ Amazon RDS PostgreSQL instance; database replication/DBA HA excluded.
- Added one Windows Server EC2 for Microsoft RDS learning, with licensing and secure-access caveats.
- Added temporary AWS ALB and AWS WAF exercises, plus a private S3 bucket.
- Kept EFS optional; excluded Transit Gateway and dedicated inspection VPC from the base lab.
- Added detailed six-day sequence, acceptance criteria, cost gates, and cleanup guidance in .ai/IMPLEMENTATION_PLAN_6_DAYS.md.
- No new AWS resources were created by this documentation update.

## 2026-10-27 — Local tooling prepared
- Installed and verified Terraform v1.17.0 on Ubuntu 24.04.5 LTS.
- Installed and verified AWS CLI v2.38.6.
- Verified Git 2.43.0.
- Verified Ansible core 2.21.5 in the user's ~/ansible-venv; localhost ping had previously succeeded.
- Confirmed day-to-day shell is the normal antuan account, not root.
- Earlier lab AWS CLI authentication and Terraform deployment were completed later; see .ai/STATE.md for historical verified results.
- No resources for the revised six-day architecture have been created.

## 2026-10-25 — Initial documentation
- Defined project purpose and learning outcomes.
- Recorded user-reported environment and AWS credit/access deadline.
- Documented proposed local Linux automation VM and minimal AWS web/database design.
- Added cost-first provisioning and cleanup rules.
- Added security requirements and Git protections for secrets and Terraform state.
- Added handoff guide and prioritized backlog.
- No AWS resources were created during documentation initialization.

## 2026-11-04 — Added EC2 security and monitoring practice track
- Added .ai/EC2_SECURITY_MONITORING_PRACTICE_PLAN.md for EC2 hardening, disk monitoring, dashboards, email alerts, and scheduled storage reports.
- Documented practice gaps in CloudWatch Agent, guest memory/filesystem metrics, IAM instance roles, dashboards, alarms, SNS, and scheduled reporting.
- Added prerequisites, staged exercises, acceptance criteria, evidence requirements, and cost gates.
- Clarified that standard CPU/network metrics differ from guest RAM/disk metrics, and alarms differ from periodic reports.
- No AWS resources were created or changed.


## 2026-12-29 — Completed Lab 15 EC2 replacement using an AMI
- Added `labs/15-ec2-replacement-with-ami-across-az.md` documenting the snapshot/AMI workflow, Server C launch, SSM connectivity troubleshooting, Docker/HTTP validation, ALB health, Server A replacement, and cleanup.
- Updated STATE, SESSION, LEARNING_ROADMAP, and TODO to record Labs 14–15 and the current B/C application tier.
- Recorded that the first Server C launch had no Public IPv4 address and could not register with SSM because the VPC has no NAT Gateway or SSM VPC endpoints; recreating it with Auto-assign Public IP enabled restored SSM access.
- Recorded that Server C became Healthy in `shopsphere-tg` and the user confirmed the ShopSphere site worked through the ALB before Server A was terminated.
- Recorded user-confirmed deletion of the temporary Lab 15 AMI and snapshot.
- Noted that Lab 14 is completed in hands-on work but still lacks its dedicated lab document.
- No AWS resources were created, modified, or deleted by this documentation update.
