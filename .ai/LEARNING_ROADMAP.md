# AWS Learning Roadmap — ShopSphere

Last updated: 2026-12-19  
Status: Active learning roadmap. Completed work and planned work are separated below. This roadmap supersedes the old fixed six-day sequence for the current hands-on learning track.

## Learning approach

- Build understanding through the AWS Management Console first; use the terminal inside EC2 where needed.
- Progress one manageable step at a time. The learner performs the actions and confirms results before the next major step.
- Introduce each AWS service to solve a clear requirement, not just to increase the service count.
- Review security, reliability, cost, validation, troubleshooting, and cleanup throughout the labs.
- Do not create potentially billable resources without explaining charges, dependencies, idle/stopped costs, and cleanup, then receiving explicit approval.
- Keep GitHub documentation aligned with verified implementation. Never commit credentials, private keys, database passwords, tokens, or sensitive logs.

## Part 1 — Completed learning and implementation

### Lab 1 — First public web server
- Launched an Ubuntu EC2 instance in the default VPC in eu-north-1.
- Connected using EC2 Instance Connect.
- Installed Apache on the host and verified local and public HTTP access.
- Learned the basic relationship between EC2, public IPv4, Security Groups, subnet routing, and an Internet Gateway.

### Lab 2 — Docker fundamentals
- Installed Docker Engine, Compose, and Buildx on the existing EC2 host.
- Ran the hello-world image and an Apache httpd container.
- Published the container on loopback port 8080 and tested it locally.
- Compared a host-based web service with a containerized service.

### Lab 3 — ShopSphere static website
- Created the ShopSphere storefront and committed the source to GitHub.
- Deployed the static site to the EC2 host's Apache web root.
- Verified HTTP 200 and public website access.
- Current site is a demonstration frontend: no backend, database, real checkout, payment processing, or customer-data storage.

### Lab 4 — EC2 security baseline review (partial)
- Inspected Security Group rules, NACL, instance role, EBS encryption state, listening ports, UFW state, package updates, and unattended upgrades.
- Deferred deeper OS hardening, SSH changes, UFW configuration, EBS encryption migration, and advanced NACL restrictions so the course can prioritize AWS engineering.

### Lab 5 — Custom VPC and network foundations
- Created `shopsphere-vpc` with CIDR `10.20.0.0/16` in eu-north-1.
- Created public subnet `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a).
- Created private database subnets `shopsphere-db-private-a` (`10.20.21.0/24`, eu-north-1a) and `shopsphere-db-private-b` (`10.20.22.0/24`, eu-north-1b).
- Attached `shopsphere-igw`; configured public and private route tables and subnet associations.
- Created public and private NACLs, `shopsphere-web-sg`, and `shopsphere-db-sg`.
- Created EC2 role `shopsphere-ec2-ssm-role` with `AmazonSSMManagedInstanceCore`.
- No EC2 application instance or RDS database has yet been launched in this new VPC. No NAT Gateway has been created.

## Part 2 — Immediate ShopSphere build sequence

The order below keeps the first application node simple, adds the database and storage foundations, then monitoring, and only then introduces a second application node and ALB. S3, SNS, and Lambda are included where they solve a concrete requirement; they are not prerequisites for publishing the first web server.

### Stage 1 — Deploy one application node in the custom VPC
1. Launch one Ubuntu EC2 instance in `shopsphere-public-a`, using `shopsphere-web-sg` and the SSM instance role.
2. Review the instance type, EBS, public IPv4, and expected cost before launch.
3. Deploy the existing ShopSphere site/web service and validate access.
4. Confirm administration and application traffic paths.
5. Record the temporary limitation: this first node is directly reachable through its public entry point; the later ALB stage will change the public access pattern.

Acceptance: ShopSphere responds from the new VPC and the instance is manageable through the selected administration method.

### Stage 2 — Add a private Amazon RDS database
1. Create a DB subnet group using the two existing private DB subnets in separate AZs.
2. Deploy one small PostgreSQL RDS instance with Single-AZ deployment, Public access disabled, and encryption enabled, subject to cost review and approval.
3. Configure database ingress only from `shopsphere-web-sg` on TCP 5432.
4. Create a dedicated least-privilege application database user.
5. Connect the application to RDS and test both successful and denied access paths.
6. Keep database credentials out of source code, GitHub, command history where practical, and logs.

Important: the DB subnet group spans at least two AZs, but the database itself remains Single-AZ. This is not Multi-AZ database high availability. RDS subnet-group AZ coverage does not require enabling a standby database.

Acceptance: the application can reach the private database; public/unapproved database access is denied; database connectivity and limitations are documented.

### Stage 3 — S3 storage and object lifecycle
1. Create one private S3 bucket for a defined ShopSphere use case, such as static assets, sanitized exports, or backup exercises.
2. Review Block Public Access, bucket policy, IAM access, default encryption, versioning, and lifecycle settings.
3. Upload and retrieve a test object; validate that unauthorized/public access is denied.
4. Learn the difference between S3 object storage, EBS block storage, EFS shared file storage, and RDS database storage.
5. Optional follow-up: host a simple static dashboard/frontend from S3 to understand static website hosting. Keep the bucket private by default; if public website hosting is intentionally tested, explain the public-access implications and consider CloudFront with private S3 origin as the safer pattern.

Important: S3 does not create CloudWatch metrics dashboards. S3 can store dashboard website files or exported data, but CloudWatch Dashboards visualize AWS metrics. A dynamic dashboard that reads live metrics needs an appropriate data/API integration.

Acceptance: the private bucket's access behavior, encryption, versioning/lifecycle choice, and object recovery are tested and documented.

### Stage 4 — CloudWatch monitoring and operational visibility, with SNS notifications
1. Review the default EC2 metrics and RDS metrics.
2. Create a practical dashboard for instance and database health.
3. Configure selected alarms for meaningful conditions, and learn notification delivery where approved.
4. Introduce CloudWatch Logs and the CloudWatch Agent when guest OS memory, filesystem, or application log visibility is required.
5. Distinguish standard EC2 metrics (such as CPU and network) from guest-level memory and disk metrics, which require an agent/custom metric path.
6. Configure Amazon SNS as the notification destination for selected CloudWatch alarms; confirm the email subscription and test delivery where approved.
7. Review CloudWatch and SNS pricing for metrics, alarms, dashboards, logs, retention, and notifications before enabling paid features.

Acceptance: dashboard values are understood, alarm behavior and SNS delivery are tested, and monitoring gaps/costs are documented.

### Stage 5 — Expand to a second application node and add ALB
1. Add the required application subnet in a second AZ and place the second application node there.
2. Add a second public subnet in another AZ for the internet-facing ALB; associate it with a public route table.
3. Create an ALB, target group, listener, and health check after pricing review and explicit approval.
4. Register both application nodes and test request distribution.
5. Stop or make one target unhealthy in a controlled test and observe ALB health behavior.
6. Restrict application-node inbound traffic to the ALB Security Group; avoid direct public access to application nodes once the ALB path is validated.
7. Explain that an ALB needs subnets in at least two AZs and has independent ongoing charges. An ALB with only one healthy target does not provide application redundancy.

Acceptance: ALB routes to both healthy targets, detects an unhealthy target, and the design's remaining availability limitations are clear.

### Stage 6 — AWS security review and improvements
Conduct a structured review of the completed architecture:
- IAM users, roles, trust policies, permissions, and least privilege.
- Security Groups, NACLs, subnet exposure, route tables, public IPv4, and administration paths.
- EC2 and database patching, encryption, secrets handling, and backup/recovery.
- S3 bucket security if/when S3 is introduced.
- CloudTrail audit events, CloudWatch logs/alarms, and evidence retention.
- AWS Config, GuardDuty, Security Hub, Inspector, and WAF as relevant; review each service's scope, prerequisites, and pricing before activation.
- Map selected controls to relevant CIS AWS Foundations Benchmark, AWS Well-Architected, NIST, and ISO/IEC 27001 guidance without claiming certification or compliance.
- Record findings, risk, remediation, retesting, and residual limitations.

Deeper Ubuntu hardening and detailed host security work remain a separate follow-up, not a reason to interrupt the current AWS architecture sequence.

Acceptance: produce an evidence-backed security review with prioritized findings, selected remediations, retest results, and explicit limitations.

## Part 3 — Further engineering modules

These are follow-on modules, introduced when the core ShopSphere stages are understood:

- **Serverless and event-driven integrations:** learn AWS Lambda after the core compute, storage, and monitoring foundations. Build a small function triggered by an S3 event or EventBridge schedule; optionally publish its result through SNS. Cover IAM execution roles, retries, timeouts, logs, idempotency, error handling, and cost. Lambda is appropriate for event-driven tasks and lightweight automation, not a replacement for every continuously running web service.
- **AWS WAF:** attach a Web ACL to the ALB, understand managed rules, Count versus Block, metrics, and logging.
- **CloudTrail and configuration auditing:** account activity, resource configuration history, evidence collection, and cloud infrastructure audit reporting.
- **Windows on AWS:** Windows Server EC2, secure administration, and Microsoft Remote Desktop Services concepts. Keep Amazon RDS (database) distinct from Microsoft RDS (Remote Desktop Services).
- **Infrastructure as Code:** after the console-built architecture is understood, use Terraform to describe and safely reproduce selected resources. Learn state, plans, drift, review, and teardown.
- **Configuration automation:** use Ansible for repeatable EC2 operating-system and application configuration.
- **Git/GitHub workflow:** branches, pull requests, reviews, versioned lab documentation, and safe change history. GitHub is already used for the ShopSphere application and course records.
- **Containers and AWS compute:** ECR, ECS/Fargate, and later EKS/Kubernetes when there is a real learning requirement.
- **Further serverless integration:** extend the Lambda exercise with API Gateway, EventBridge, SQS, and Step Functions only when a ShopSphere requirement justifies them.
- **Reliability and recovery:** Multi-AZ application/database design, Auto Scaling, backup restore tests, RTO/RPO, and disaster recovery.
- **Advanced networking and enterprise:** VPC endpoints, peering, VPN/hybrid connectivity, Transit Gateway, centralized inspection, Organizations, and multi-account governance.
- **FinOps and AI-assisted operations:** budgets and cost allocation, rightsizing, cost analysis, and carefully scoped AI assistance for logs, troubleshooting, and security analysis.

## Current next action

Continue with Stage 1: launch and configure one ShopSphere application EC2 instance in the new custom VPC. Do not add the second application node, ALB, NAT Gateway, or Multi-AZ database until the relevant later stage. Review costs and obtain explicit approval before launching billable resources.

## Progress tracking

Update this roadmap and the project state after each completed lab. A stage is complete only after implementation evidence, validation, limitations, and cost/cleanup notes are recorded.
