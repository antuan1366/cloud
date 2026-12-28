# AWS Learning Roadmap — ShopSphere

Last updated: 2026-12-28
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
- Two Ubuntu EC2 application nodes run the ShopSphere Docker/Nginx container and are registered in target group `shopsphere-tg`.
- ALB listeners: HTTP:80 redirects to HTTPS:443; HTTPS:443 forwards to `shopsphere-tg`.
- RDS PostgreSQL is private and Single-AZ. The database subnet group spans two AZs; that does not make the database Multi-AZ.
- S3 bucket `shopsphere-storage-123564` is private. Lab 11 added separate IAM roles: `shopsphere-server-a-role` and `shopsphere-server-b-role`, each retaining `AmazonSSMManagedInstanceCore` and receiving a different S3 policy.
- Server A is intended for read-only access to `shopsphere/`; Server B is intended for backup writes/listing under `shopsphere-backups/`. No NAT Gateway or SSM VPC endpoints are deployed.
- Application instances are currently in public subnets as a transitional learning design. The ALB is the intended public entry point; app inbound HTTP is restricted to the ALB security group. SSM administration works.
- The ALB continues to incur charges while provisioned, even when application traffic is low. RDS, EC2/EBS, public IPv4, CloudWatch, snapshots, and future storage/backup services may also incur ongoing charges.
- Do not infer that the application uses RDS or S3 simply because the resources exist. No application backend/database integration has been demonstrated.

## Part 2 — Current progress and next scenario

### Scenario 11 — IAM Roles, Policies, and EC2-to-S3 access

**Status: Completed with one explicitly unverified test.** Dedicated customer-managed S3 policies and EC2 roles were created for Server A and Server B. Both roles retain `AmazonSSMManagedInstanceCore`; both EC2 instances successfully reconnected through Session Manager. `aws sts get-caller-identity` confirmed the assumed role on each instance.

Verified behavior:
- Server A can list `shopsphere/` and is denied listing `shopsphere-backups/`.
- Server B can upload and list `backup-test.txt` under `shopsphere-backups/` and is denied listing `shopsphere/`.
- Server A was denied access to the backup object with HTTP 403.
- No permanent AWS access keys were entered or stored on the instances.

**Not verified:** a successful Server A `GetObject` from `shopsphere/`. The test object was found in the backup prefix, so the intended application-prefix download test was not completed. The lab is documented as completed with this limitation, not as a fully validated read workflow.

Lab record: [labs/11-iam-roles-policies-and-ec2-s3-access.md](../labs/11-iam-roles-policies-and-ec2-s3-access.md).

### Lab 12 — S3 Versioning and Object Recovery

**Status: Hands-on exercise completed.** Versioning was enabled on the private bucket. Disposable objects were uploaded/overwritten, delete markers and retained versions were inspected, and the prior object was made visible again by removing the relevant delete marker. The user reported deleting unnecessary test files; exact bucket-wide cleanup was not independently verified.

### Lab 13 — EBS Snapshot and EC2 Recovery

**Status: Recovery validation completed; AWS resource cleanup pending.** A 2 GiB encrypted gp3 data volume was created and attached to Server A in `eu-north-1a`. An ext4 filesystem was mounted at `/mnt/shopsphere-data`; two test files were created and verified. Snapshot `snap-0c28138ba5ec38a62` reached `Completed`. After the test files were deleted from the original volume, a 2 GiB recovery volume was created from the snapshot, attached to Server A, mounted read-only, and both original files and contents were verified.

Verified resources:
- Original test volume: `vol-0c2384b8b5bebc345`.
- Recovery volume: `vol-0c74f2dc1fe35f761`.
- Snapshot: `snap-0c28138ba5ec38a62`.

The recovery volume was not attached to Server B. Server B is in `eu-north-1b`, while both test volumes were created in `eu-north-1a`. EBS volumes are AZ-scoped; a volume for Server B must be created from the regional snapshot in `eu-north-1b`. Snapshot recovery was demonstrated, but copying the files back to the original volume was intentionally skipped.

**Cleanup pending:** unmount both filesystems on Server A, detach and delete the two 2 GiB test volumes, then delete the test snapshot. Never delete the 8 GiB root volumes. Mark cleanup complete only after console verification.

### Scenario 14 — EC2-to-S3 File Backup and Cross-AZ Recovery

**Next lab:** use Server A's EC2 IAM role to back up selected application/test files to the existing private S3 bucket, then use Server B's role to retrieve and restore them in `eu-north-1b`. Review and adjust least-privilege permissions only if required and explicitly approved. Validate file integrity with checksums and simulate recovery without relying on the original server.

This is file/object-level backup, not block-device recovery. S3 objects can be accessed from EC2 instances in either AZ; no EBS volume transfer is involved. Review S3 storage/request/data-transfer costs and test-object cleanup before implementation.

## Part 3 — Long-term scenario catalogue

These are planned learning scenarios drawn from the repository's existing course scope, practice plans, and the evolving ShopSphere requirements. They are not 30 pre-existing, fully written lab documents. Their order may change when a real dependency or learner decision requires it.

### Storage, backup, and recovery

12. **S3 Versioning and Object Recovery** — enable versioning, overwrite and delete test objects, inspect versions/delete markers, recover a prior version, and discuss lifecycle/retention. This is the first backup-and-restore exercise after IAM.
13. **EBS Snapshot and EC2 Recovery** — snapshot a non-root test volume, create a replacement volume, attach and validate data; compare snapshot recovery with AMI-based instance recovery and discuss application consistency.
14. **EC2-to-S3 File Backup and Cross-AZ Recovery** — back up selected files from Server A to the existing private S3 bucket using its EC2 IAM role, then retrieve and restore them on Server B in another AZ; validate checksums and least-privilege access.
15. **RDS Backup and Point-in-Time Recovery** — inspect automated backup retention, create a manual snapshot, restore to a separate DB instance, validate recovered records, and record achieved RPO/RTO. Restore creates a new DB instance and can incur additional charges.
16. **Amazon EFS and NFS Shared Storage** — mount EFS from multiple EC2 instances, understand NFS and mount targets/security groups, test shared file access, and distinguish shared storage from backup.
17. **AWS Backup Centralized Protection** — backup plans, backup vaults, recovery points, retention, supported-resource coverage, restore jobs, and evidence of restore testing. Compare native service backups with AWS Backup.

### Identity, security, audit, and operations

18. **CloudTrail and Account Activity Auditing** — inspect Event History, understand management versus data events, identify who changed a resource, and assess trail storage/retention costs.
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

- IAM and EC2-to-S3 access (Lab 11), S3 Versioning and Object Recovery (Lab 12), and EBS Snapshot and EC2 Recovery validation (Lab 13) have been completed; Lab 13 resource cleanup remains pending.
- Lab 14 will build on the existing private bucket and separate EC2 IAM roles to demonstrate file-level backup from Server A and recovery on Server B across AZs.
- RDS, EFS, and AWS Backup remain separate later recovery patterns; object storage, block storage, databases, and shared file systems have different backup semantics.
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

Finish Lab 13 cleanup: unmount both test filesystems on Server A, detach and delete the two 2 GiB test volumes, then delete the test snapshot. Verify that the two 8 GiB root volumes remain untouched. After cleanup, begin Lab 14 — EC2-to-S3 File Backup and Cross-AZ Recovery, reviewing the existing IAM policies and S3 permissions before any changes.
