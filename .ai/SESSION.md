# Latest Session Handoff

Date: 2026-12-19  
Session: Consolidated the active AWS learning roadmap and synchronized the current project handoff.

## Current learning goal
Build practical AWS Cloud Engineering capability through the ShopSphere scenario, progressing from a simple public EC2 web server toward a monitored, segmented, multi-node architecture and then broader cloud engineering/security skills.

## Active roadmap
See [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md). Current sequence:
1. Completed: first public Apache EC2 web server.
2. Completed: Docker fundamentals on the existing EC2.
3. Completed: build, GitHub versioning, and public deployment of the ShopSphere static storefront.
4. Completed as inspection only: EC2 security baseline review; deeper host hardening deliberately postponed.
5. Completed: custom VPC, public subnet, two private DB subnets, IGW, route tables, NACLs, Security Groups, and EC2 SSM role.
6. Next: launch one application EC2 in the custom VPC and deploy ShopSphere.
7. Then: create private Single-AZ RDS PostgreSQL, connect the application, and validate access controls.
8. Then: CloudWatch metrics, dashboard, alarms/notifications, and logs/agent where needed.
9. Then: add a second application node, the required second-AZ subnets, and an internet-facing ALB; test target health and traffic distribution.
10. Then: structured AWS security review and selected improvements.

## Later learning modules
S3 and storage (including an optional static website exercise), AWS WAF, CloudTrail and cloud auditing, Windows Server/Microsoft Remote Desktop Services, Terraform, Ansible, deeper Git workflows, ECS/ECR and later EKS, Lambda and event-driven integrations (S3/EventBridge/SNS, then API Gateway/SQS/Step Functions as justified), high availability/disaster recovery, advanced networking, enterprise/multi-account architecture, FinOps, and AI-assisted operations. Introduce them progressively when they solve a real learning requirement.

## Current AWS environment — user-reported / previously verified during labs
- Region: eu-north-1 (Stockholm).
- Custom VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public subnet: `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a).
- Private DB subnets: `shopsphere-db-private-a` (`10.20.21.0/24`, eu-north-1a) and `shopsphere-db-private-b` (`10.20.22.0/24`, eu-north-1b).
- IGW, route tables, public/private NACLs, web/DB Security Groups, and EC2 SSM role have been created.
- No EC2 application instance or RDS database has been launched in the custom VPC yet.
- No NAT Gateway, ALB, or WAF has been created for the custom VPC.

## Constraints and decisions
- Console-first for the current AWS build; Terraform/AWS CLI infrastructure deployment comes later.
- One manageable step at a time; wait for the user's result/approval before progressing.
- User asked to prioritize AWS learning and postpone detailed Ubuntu hardening, SSH/UFW changes, EBS encryption migration, and advanced NACL restrictions.
- Start with one app node and a Single-AZ RDS database. The DB subnet group spans two AZs; this does not mean Multi-AZ database deployment.
- Do not introduce the second app node or ALB before the first app + database + monitoring stages are complete.
- No NAT Gateway in the current simple design.
- ALB requires subnets in at least two AZs and has separate ongoing charges.
- Before any potentially billable AWS action, explain costs, dependencies, idle/stopped charges, risks, and cleanup; obtain explicit approval.
- Account belongs to a friend; user has IAM AdministratorAccess but no root or confirmed billing access. Do not assume credits or Free Tier coverage.

## Immediate next step
Resume Stage 1 of the roadmap: review the EC2 launch configuration for one Ubuntu application node in `shopsphere-public-a`, then obtain explicit approval before launch.

## Documentation rules
- Update the roadmap and state after completed labs with evidence, tests, known limitations, and cost/cleanup notes.
- Each completed lab gets a concise GitHub lab document (20–40 lines).
- Do not commit secrets, credentials, private keys, database passwords, tokens, or sensitive logs.
- Only update repository files when explicitly requested.
