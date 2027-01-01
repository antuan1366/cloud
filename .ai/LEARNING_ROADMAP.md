# AWS Learning Roadmap — ShopSphere

Last updated: 2027-01-01
Status: Active, evolving hands-on curriculum. This roadmap separates verified implementation, partially completed work, and future scenarios. It supersedes the stale fixed six-day sequence and earlier assumptions that the custom-VPC environment had not yet been deployed.

## Learning principles

- Use the AWS Management Console first for infrastructure in the current learning iteration; use commands on EC2 for OS/application work and validation.
- Teach one manageable step at a time. The learner performs actions and shares evidence before the next step.
- Do not create, modify, or delete AWS resources without explicit authorization.
- Before potentially billable actions, explain cost drivers, idle/stopped charges, dependencies, risks, and cleanup; obtain explicit approval.
- Teach the reason for each component, traffic/data flow, alternatives, trade-offs, security, validation, troubleshooting, and operational limitations.
- Keep ShopSphere as the continuous business scenario. Do not add services just to increase the service count.
- Persian for instruction and discussion; English for AWS terms, commands, code, and repository documentation.
- Keep documentation aligned with verified or clearly identified user-reported state. Never commit secrets, private keys, passwords, tokens, or sensitive logs.
- The course is flexible in length. The scenario catalogue is a long-term plan, not a promise to deploy every service or a fixed schedule.

## Part 1 — Current ShopSphere implementation

Region: `eu-north-1` (Europe/Stockholm).

### Completed and demonstrated

1. **Initial EC2 web server:** Ubuntu EC2, Apache, public HTTP access, and basic Security Group / route / Internet Gateway behavior.
2. **Docker fundamentals:** Docker installation and container execution; compared host-based and containerized web services.
3. **ShopSphere frontend:** static storefront deployed and served; this is not a production e-commerce backend and has no real checkout or payment processing.
4. **EC2 security baseline review — partial:** inspected instance exposure, Security Groups, NACLs, IAM role, storage and host settings. Deeper OS hardening remains deferred.
5. **Custom VPC foundations:** `shopsphere-vpc` (`10.20.0.0/16`), public and private DB subnets, Internet Gateway, route tables, NACLs, Security Groups, and SSM instance role.
6. **Private RDS PostgreSQL:** DB subnet group across two AZs; Single-AZ `db.t3.micro` instance, private access, EC2-to-RDS connectivity, TLS verification, dedicated application DB user/schema/table, and sample data. The static website is not yet connected to a backend that uses this database.
7. **Private S3 bucket:** `shopsphere-storage-123564`, Block Public Access enabled, ACLs disabled, SSE-S3 default encryption, and test object upload/retrieval. EC2 access was later integrated through dedicated IAM roles in Lab 11; versioning and recovery remain future work.
8. **CloudWatch and SNS:** `ShopSphere-Monitoring` dashboard, EC2 high-CPU alarm, SNS topic/email subscription, and alarm action configured. Actual email delivery on a real alarm transition has not yet been proven. The dashboard includes EC2 CPU, RDS connections, and RDS free storage.
9. **Second application node and ALB:** two EC2 application targets in separate AZs behind an internet-facing ALB; target health and traffic to both targets were tested. A controlled unhealthy-target exercise was performed. Both targets were later verified Healthy. This is a two-target active/active target group, not a guarantee of exactly 50/50 distribution or full application/database HA.
10. **HTTPS and redirect:** HTTPS listener on ALB using an imported self-signed certificate; HTTP listener redirects to HTTPS with HTTP 301. HTTPS encryption and redirect were tested. Browsers do not trust the self-signed certificate. ALB-to-target traffic remains HTTP, so encryption is not end-to-end.

### Current architecture and known limitations

- VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public subnets: `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a) and `shopsphere-b` (`10.20.2.0/24`, eu-north-1b).
- Private DB subnets: `shopsphere-db-private-a` (`10.20.21.0/24`) and `shopsphere-db-private-b` (`10.20.22.0/24`).
- Server B in `eu-north-1b` and Server C in `eu-north-1a` run the ShopSphere Docker/Nginx container and are registered in target group `shopsphere-tg`; original Server A was terminated after Server C passed validation.
- ALB listeners: HTTP:80 redirects to HTTPS:443; HTTPS:443 forwards to `shopsphere-tg`.
- RDS PostgreSQL is private and Single-AZ. The database subnet group spans two AZs; that does not make the database Multi-AZ.
- S3 bucket `shopsphere-storage-123564` is private. Lab 11 added separate IAM roles: `shopsphere-server-a-role` and `shopsphere-server-b-role`, each retaining `AmazonSSMManagedInstanceCore` and receiving a different S3 policy.
- Server A is intended for read-only access to `shopsphere/`; Server B is intended for backup writes/listing under `shopsphere-backups/`. No NAT Gateway or SSM VPC endpoints are deployed.
- Application instances are currently in public subnets as a transitional learning design. The ALB is the intended public entry point; app inbound HTTP is restricted to the ALB security group. SSM administration works.
- Dedicated EC2 Security Groups are now used: `shopsphere-server-b-sg` for Server B and `shopsphere-server-c-sg` for Server C. Both allow HTTP/80 from `shopsphere-alb-sg`; old `shopsphere-app-sg` and `shopsphere-web-sg` resources were retained but detached from the instances.
- Lab 16 created regional EFS `shopsphere-efs` (`fs-063c1a55c047da055`) with Standard storage, Bursting throughput, encryption at rest, and mount targets in both application AZs. Server B and Server C mounted it using NFSv4.1 and successfully shared a file bidirectionally. The user reported deleting the EFS filesystem and completing client-side mount cleanup; deletion was not independently verified.
- The ALB continues to incur charges while provisioned, even when application traffic is low. RDS, EC2/EBS, public IPv4, CloudWatch, EFS storage/mount targets, snapshots, and data transfer may also incur ongoing charges.
- Do not infer that the application uses RDS or S3 simply because the resources exist. No application backend/database integration has been demonstrated.

## Part 2 — Current progress and next scenario

### Lab 11 — IAM Roles, Policies, and EC2-to-S3 access
**Status: Completed with one unverified test.** Server A and Server B use separate EC2 roles and scoped S3 permissions. Server A's successful `GetObject` from `shopsphere/` was not verified; Server A has since been terminated. Do not report that test as successful.

### Lab 12 — S3 Versioning and Object Recovery
**Status: Hands-on exercise completed.** Versioning, object versions, delete markers, and recovery of a prior object version were exercised. The user reported deleting unnecessary test files; exact cleanup of all versions and markers was not independently verified.

### Lab 13 — EBS Snapshot and EC2 Recovery
**Status: Recovery validation completed; cleanup reported complete by the user.** A 2 GiB encrypted gp3 data volume was snapshotted, test files were deleted, and a recovery volume created from the snapshot was mounted read-only. Both files and contents were verified. The exact old resource cleanup was not independently rechecked during Lab 15 closeout.

### Lab 14 — EC2-to-S3 File Backup and Cross-AZ Recovery
**Status: Hands-on exercise completed.** Server A uploaded a test file and archive to the existing private S3 bucket using its EC2 role. Server B listed and downloaded the objects, extracted the archive, and validated restored file hashes. The test demonstrated file/object-level recovery across AZs; it did not move an EBS volume. A dedicated Lab 14 file has not yet been backfilled in the repository.

### Lab 15 — EC2 Replacement Using an AMI Across Availability Zones
**Status: Completed and cleaned up.** A snapshot of Server B's 8 GiB root EBS volume (`snap-01b7217a1af78ebdc`) was used to create AMI `ShopSphere-ServerB-Lab15-AMI`. Server C was launched from that AMI in `eu-north-1a`, configured with its own subnet, Security Group, IAM role, and public-IP setting, and connected through SSM. The first launch lacked a Public IPv4 address; with no NAT Gateway or SSM VPC endpoints, SSM registration failed. Recreating C with Auto-assign Public IP enabled resolved connectivity. Docker container `shopsphere-container` was running and local HTTP returned 200. C was registered in `shopsphere-tg`, became Healthy, and the user confirmed the site worked through the ALB. Server A was terminated only after C was healthy and the ALB test passed. The user confirmed the final B/C target state and cleanup checks; the temporary AMI and snapshot were deleted.

Lab record: [labs/15-ec2-replacement-with-ami-across-az.md](../labs/15-ec2-replacement-with-ami-across-az.md).

## Current next learning objective

**Lab 17 — AWS Backup Centralized Protection: deferred to the end of the course.** A Backup Vault, Backup Plan, resource assignment, and on-demand EC2 backup were created for Server C. The backup job completed and a Recovery Point was visible. Restore was not completed because the IAM role setup failed: AWS Backup could not use the selected EC2 instance roles, and the console could not automatically create the required role. The user reports removing all Lab 17 configuration. No successful restore was demonstrated. Revisit this lab at the end of the course with a dedicated AWS Backup service role and a fresh permissions review.

**Next: Lab 18 — CloudTrail and Account Activity Auditing.** Start with read-only inspection of Event History; do not create a trail or enable paid event types until costs and retention are reviewed and the user approves.

## Part 3 — Long-term scenario catalogue

These are planned learning scenarios drawn from the repository's existing course scope, practice plans, and the evolving ShopSphere requirements. They are not 30 pre-existing, fully written lab documents. Their order may change when a real dependency or learner decision requires it.

### Storage, backup, and recovery

12. **S3 Versioning and Object Recovery** — enable versioning, overwrite and delete test objects, inspect versions/delete markers, recover a prior version, and discuss lifecycle/retention. This is the first backup-and-restore exercise after IAM.
13. **EBS Snapshot and EC2 Recovery** — snapshot a non-root test volume, create a replacement volume, attach and validate data; compare snapshot recovery with AMI-based instance recovery and discuss application consistency.
14. **EC2-to-S3 File Backup and Cross-AZ Recovery** — back up selected files from Server A to the existing private S3 bucket using its EC2 IAM role, then retrieve and restore them on Server B in another AZ; validate checksums and least-privilege access.
15. **EC2 Replacement Using an AMI Across Availability Zones** — snapshot Server B's root volume, create an AMI, launch a replacement in another AZ, configure instance-level networking/IAM separately, validate SSM and application health, replace an ALB target safely, and clean up temporary recovery artifacts.
16. **Amazon EFS and NFS Shared Storage — Completed.** Regional EFS was mounted from Server B and Server C using NFSv4.1; bidirectional shared file access was verified. Cleanup remains pending.
17. **AWS Backup Centralized Protection — Deferred to course end.** Initial backup creation and recovery-point inspection succeeded, but EC2 restore was blocked by IAM role creation/assumption permissions. User reports deleting all Lab 17 configuration. Revisit with a dedicated AWS Backup service role and complete restore validation.

### Identity, security, audit, and operations

18. **CloudTrail and Account Activity Auditing — Next.** Inspect Event History, understand management versus data events, identify who changed a resource, and assess trail storage/retention costs. Begin read-only; review costs before creating a trail or enabling data events.
19. **Secrets Manager and Application Secrets** — move a lab database secret out of source/configuration files, grant least-privilege retrieval, discuss rotation support and service costs.
20. **Systems Manager Operations and Patch Management** — Session Manager, inventory, patch baselines, maintenance windows, and operational controls for Linux/Windows instances.
21. **CloudWatch Agent and Host-Level Monitoring** — collect memory, filesystem, and application logs; compare guest metrics with native EC2 metrics; extend the existing dashboard and validate alarm dimensions.
22. **Cloud Infrastructure Security Assessment** — assess IAM, network exposure, S3 protection, logging, vulnerability/configuration controls, and backup coverage; produce a risk-ranked evidence-based report without claiming formal certification or attestation.

### Networking and application architecture

23. **VPC Endpoints and Private AWS Service Access** — compare Gateway and Interface endpoints, DNS, route behavior, endpoint policies, security groups, and NAT alternatives. Review hourly/data processing charges before Interface endpoints.
24. **Move Application Nodes to Private Subnets** — design controlled administration and outbound access using VPC endpoints or an approved egress design; move the ALB-facing application targets without exposing them directly.
25. **Route 53 and Trusted Custom DNS** — domain registration/hosted zones, records, routing basics, health checks, and public ACM certificate validation. Domain registration and hosted-zone charges must be reviewed.
26. **Application Auto Scaling and Launch Templates** — build an Auto Scaling Group behind the ALB, health checks, scaling policies, launch templates, and controlled scale-in/out tests.
27. **Multi-AZ Database and Resilience** — compare Single-AZ and Multi-AZ RDS, failover behavior, maintenance implications, and cost. Do not enable Multi-AZ without explicit cost approval.
28. **CloudFront CDN and Caching** — introduce only after the ALB/HTTP origin and DNS foundations are understood; cache static assets, avoid unsafe dynamic caching, and test invalidation.
29. **AWS WAF Web Application Protection** — Web ACLs, managed rule groups, Count versus Block, rate-based rules, metrics/logging, and safe test requests. Review WAF pricing before activation.
30. **Multi-Region Disaster Recovery and Global Accelerator** — design a second-Region recovery target, traffic failover, Route 53 health-based routing, and Global Accelerator anycast/static IP concepts. This is an advanced, cost-sensitive scenario and comes after regional HA/DR foundations.

### Automation, modern compute, and enterprise engineering

31. **Lambda and Event-Driven Automation** — trigger a function from an S3 event or EventBridge schedule; cover execution roles, retries, idempotency, timeouts, logs, and error handling.
32. **Messaging and Decoupled Workflows** — SNS, SQS, dead-letter queues, retries, visibility timeout, and a realistic asynchronous ShopSphere workflow.
33. **API Gateway and Serverless API Integration** — expose a small API backed by Lambda; cover authorization, throttling, logging, and costs.
34. **Windows Server on EC2 and SQL Server Options** — secure Windows administration, storage/patching, and compare RDS for SQL Server with SQL Server on EC2, including licensing and cost.
35. **Terraform and Infrastructure as Code** — convert selected, understood console-built resources into Terraform; learn state, plan/review, drift, imports, secrets handling, and safe teardown.
36. **Ansible and Configuration Automation** — repeatable Linux/Windows configuration, inventories, variables, idempotency, and controlled changes.
37. **Container Registry and Managed Containers** — ECR, ECS/Fargate, image lifecycle, task roles, networking, deployment, scaling, and monitoring; introduce EKS only if a concrete requirement justifies Kubernetes.
38. **CI/CD with GitHub** — branches, pull requests, review, automated build/test/deploy pipeline, environment separation, and secure handling of deployment credentials.
39. **AWS Organizations and Multi-Account Governance** — account boundaries, organizational units, SCPs, centralized identity/logging, and landing-zone concepts.
40. **FinOps and Cost Optimization** — budgets/alerts where permissions allow, Cost Explorer, tags, rightsizing, storage lifecycle, idle-resource review, and cost allocation.
41. **AI-Assisted Cloud Engineering** — carefully scoped AI support for log analysis, troubleshooting, security review, and AWS AI services such as Amazon Bedrock; evaluate data privacy, permissions, accuracy, and cost before use.

The catalogue intentionally contains more than 30 scenarios because the course is not constrained to an arbitrary count. Some scenarios may be combined, split, postponed, or omitted if they do not serve the learner's goals or the ShopSphere architecture.

## Part 4 — Sequencing decisions

- Labs 11–16 have been completed in hands-on work, with the limitations recorded above. Lab 14 demonstrated S3 file backup and cross-AZ restore; Lab 15 demonstrated AMI-based EC2 replacement across AZs; Lab 16 demonstrated shared EFS access across AZs. Lab 16 cleanup is still pending.
- EFS and AWS Backup remain separate storage/protection patterns; object storage, block storage, and shared file systems have different access and recovery semantics. AWS Backup Lab 17 is deferred to the end of the course after an IAM-related restore blocker; its configuration was reportedly removed.
- CloudTrail, Secrets Manager, private subnet architecture, and operations follow as security/operational foundations.
- CloudFront and WAF are postponed until the ALB origin, application traffic, and DNS/HTTPS concepts are established.
- Global Accelerator is postponed until multi-Region endpoints and disaster recovery are understood.
- Terraform and Ansible follow console-based implementation so infrastructure and OS behavior are understood before automation.

## Part 5 — Lab completion and documentation

A scenario is complete only after its acceptance criteria and practical validation are met. For each completed lab, record:
- Business requirement and architecture/data flow.
- AWS resources and important configuration choices.
- Validation and troubleshooting evidence.
- Security decisions and known limitations.
- Cost drivers, ongoing resources, and cleanup performed or still required.
- Key concepts learned and next logical scenario.

When explicitly authorized, add a dedicated `labs/NN-short-topic-name.md` file to GitHub with approximately 20–40 concise lines for each completed lab. Do not write completion documentation before the lab has actually been completed. Keep secrets and sensitive evidence out of the repository.

## Current next action

Begin Lab 18 — CloudTrail and Account Activity Auditing. Start with read-only Event History inspection in `eu-north-1`. Explain the difference between management events and data events, identify relevant ShopSphere changes, and review CloudTrail trail/storage costs before proposing any billable configuration. Lab 17 AWS Backup is deferred to the end of the course.
