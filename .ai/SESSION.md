# Latest Session Handoff

Date: 2026-12-27  
Session: Completed Lab 11 IAM role separation and synchronized the lab documentation backlog.

## Current learning goal
Build practical AWS Cloud Engineering capability through the ShopSphere scenario, progressing from a simple EC2-hosted storefront to segmented networking, managed data services, monitoring, load balancing, security, recovery, and automation.

## Current roadmap
See [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md). Labs 1–3 and 5–11 are documented as completed; Lab 4 is documented as a partial security-baseline inspection. Scenario 12, S3 Versioning and Object Recovery, is next.

## Current AWS environment
- Region: `eu-north-1` (Stockholm).
- VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public app subnets: `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a) and `shopsphere-b` (`10.20.2.0/24`, eu-north-1b).
- Private DB subnets: `shopsphere-db-private-a` (`10.20.21.0/24`) and `shopsphere-db-private-b` (`10.20.22.0/24`).
- Two Ubuntu EC2 application nodes serve the ShopSphere Docker/Nginx static frontend and are targets in `shopsphere-tg`.
- Internet-facing ALB `shopsphere-alb` redirects HTTP:80 to HTTPS:443 and forwards HTTPS traffic to the target group.
- ALB uses an imported self-signed certificate matching its DNS name. Browser trust warnings are expected; ALB-to-target traffic remains HTTP.
- RDS PostgreSQL is private and Single-AZ. No backend integration from the static frontend to RDS has been demonstrated.
- S3 bucket `shopsphere-storage-123564` is private, Block Public Access enabled, ACLs disabled, SSE-S3 encrypted, and currently used for lab objects.
- Server A uses `shopsphere-server-a-role`; Server B uses `shopsphere-server-b-role`. Both roles retain `AmazonSSMManagedInstanceCore` and have distinct S3 permissions.
- No NAT Gateway or SSM VPC endpoints are deployed. Application nodes remain in public subnets as a transitional design, with inbound HTTP restricted to the ALB security group.

## Lab 11 evidence and remaining limitation
- Both EC2 instances successfully reconnected through Systems Manager after role replacement.
- STS caller identity showed the expected assumed role on each instance.
- Server A could list `shopsphere/` and was denied listing `shopsphere-backups/`.
- Server B uploaded and listed `backup-test.txt` in `shopsphere-backups/` and was denied listing `shopsphere/`.
- Server A was denied reading the backup object with HTTP 403.
- A successful Server A `GetObject` from the intended `shopsphere/` prefix was not tested because the test object was in the backup prefix. Do not claim that read test passed.

## Next learning objective
Scenario 12 — S3 Versioning and Object Recovery:
- Explain versioning, object versions, delete markers, and recovery.
- Use a disposable test object, not important data.
- Review storage cost implications and define cleanup.
- Obtain approval before enabling versioning or modifying the bucket.
- Validate restoration of an earlier object version.

## Constraints and decisions
- Console-first for AWS infrastructure deployment; use CLI commands on EC2 for learning and validation.
- One manageable step at a time; wait for the user's result/approval before progressing.
- CloudFront and WAF remain postponed until the ALB origin and DNS/HTTPS foundations are sufficiently understood.
- Global Accelerator remains postponed until multi-Region architecture and DR are covered.
- No NAT Gateway in the current design.
- Before potentially billable AWS changes, explain charges, dependencies, idle/stopped costs, risks, and cleanup; obtain explicit approval.
- Do not assume billing access, credits, or Free Tier eligibility.
- Never commit secrets, credentials, private keys, database passwords, tokens, or sensitive logs.

## Documentation
Every completed lab should have a concise 20–40-line Markdown file under `labs/`, with verified tests, limitations, and cost notes. The backlog created on 2026-12-27 filled the missing records for Labs 4–7 and 9–11; Lab 8 already existed.
