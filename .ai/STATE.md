# Current State

Last updated: 2026-12-19  
Status: Labs 1–3 completed; Lab 4 security baseline inspection completed but deeper hardening deferred; Lab 5 custom VPC/network foundations completed; next is deploying one application EC2 in the custom VPC.

## Active learning roadmap
The current staged course sequence is documented in [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md). It supersedes the old fixed six-day schedule as the active learning sequence. The older plan remains historical context and must not override the user's current step-by-step decisions.

## Verified completed work

### Labs 1–3 — original public environment and ShopSphere
- Lab 1: Ubuntu EC2 in eu-north-1 using the default VPC; Apache host web service; public HTTP verified.
- Lab 2: Docker installed; hello-world and Apache httpd container tested on loopback port 8080.
- Lab 3: ShopSphere static storefront committed to GitHub and deployed to the original EC2 host's Apache web root; public HTTP access verified.
- Lab documentation: `labs/01-first-public-web-server.md`, `labs/02-docker-fundamentals.md`, and `labs/03-shopsphere-static-site-deployment.md`.

### Lab 4 — security baseline inspection
- Inspected the original EC2 Security Group, NACL, IAM role state, EBS encryption state, listening ports, UFW, package updates, and unattended-upgrades.
- User chose to postpone deeper SSH hardening, UFW configuration, EBS encryption migration, detailed OS security auditing, and advanced NACL restrictions. Prioritize AWS learning.

### Lab 5 — custom VPC and network foundations
- Region: eu-north-1 (Stockholm).
- VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public subnet: `shopsphere-public-a`, `10.20.1.0/24`, eu-north-1a.
- Private DB subnets: `shopsphere-db-private-a`, `10.20.21.0/24`, eu-north-1a; and `shopsphere-db-private-b`, `10.20.22.0/24`, eu-north-1b.
- Internet Gateway: `shopsphere-igw`, attached to the custom VPC.
- Public route table has the VPC local route and default route to the IGW; associated with the public subnet.
- Private DB route table has only the VPC local route; associated with both private DB subnets. No NAT Gateway was created.
- Created public and private NACLs, `shopsphere-web-sg`, and `shopsphere-db-sg`.
- Created EC2 IAM role `shopsphere-ec2-ssm-role` with `AmazonSSMManagedInstanceCore`.
- The public subnet's auto-assign public IPv4 setting was left disabled; a public IPv4 can be explicitly assigned at EC2 launch when needed.
- No application EC2 or RDS database has yet been launched in this custom VPC.

## Current next action
Proceed with Stage 1 in [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md): launch one ShopSphere application EC2 instance in `shopsphere-public-a`, after reviewing the launch configuration and costs and obtaining explicit approval. Do not jump to a second node, ALB, NAT Gateway, or Multi-AZ database.

## Historical project context
- A previous Terraform/Ansible exercise used a t3.micro EC2 web server in us-east-1. Its previously recorded instance ID and public IP are historical only; do not assume it still exists or is safe to delete.
- The current learning iteration is Console-first. Terraform and Ansible are follow-on learning modules after the console-built architecture is understood.
- The older `.ai/IMPLEMENTATION_PLAN_6_DAYS.md` and associated proposed architecture contain earlier sequencing and design assumptions. Use the current roadmap and the latest user-approved decisions for active work.

## Account and cost context
- The AWS account belongs to a friend. User has IAM AdministratorAccess but no root access and may not have billing visibility.
- Historical credit balances and expiry dates are stale; do not assume credits, Free Tier eligibility, or billing access.
- Region currently used for this learning track: eu-north-1. Reconfirm only when relevant.
- Before potentially billable resources, explain charges, ongoing/idle costs, dependencies, risks, and cleanup; obtain explicit user approval.

## Update policy
Only update this repository when the user explicitly asks. Distinguish completed work from plans and user-reported details. Never commit secrets, private keys, credentials, database passwords, tokens, or sensitive logs.
