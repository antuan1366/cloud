# Current State

Last updated: 2026-12-28  
Status: Labs 1–3 and 5–13 completed in hands-on work; Lab 4 inspection completed with hardening deferred. Lab 11 has one explicitly unverified Server A GetObject success test. Lab 13 AWS cleanup is pending.

## Active roadmap
Follow [.ai/LEARNING_ROADMAP.md](LEARNING_ROADMAP.md) for the current ShopSphere sequence. The old fixed six-day plan and earlier session handoffs are historical context only.

## Completed lab records
- Lab 1: `labs/01-first-public-web-server.md` — public Ubuntu EC2 and Apache.
- Lab 2: `labs/02-docker-fundamentals.md` — Docker fundamentals on EC2.
- Lab 3: `labs/03-shopsphere-static-site-deployment.md` — ShopSphere static storefront deployment.
- Lab 4: `labs/04-ec2-security-baseline-review.md` — inspection completed; deeper hardening deliberately deferred.
- Lab 5: `labs/05-custom-vpc-and-network-foundations.md` — custom VPC, subnets, routing, NACLs, Security Groups, and SSM role.
- Lab 6: `labs/06-custom-vpc-ec2-and-rds-deployment.md` — application EC2 and private Single-AZ RDS PostgreSQL deployment/connectivity.
- Lab 7: `labs/07-private-s3-object-storage.md` — private S3 bucket, ownership, public-access blocking, encryption, and test upload.
- Lab 8: `labs/08-cloudwatch-monitoring-and-alerting.md` — dashboard, CPU alarm, SNS email subscription; actual alarm-triggered email delivery remains untested.
- Lab 9: `labs/09-second-ec2-and-application-load-balancer.md` — second EC2 target, ALB, health checks, and target-failure exercise.
- Lab 10: `labs/10-alb-https-and-http-redirect.md` — self-signed certificate on ALB, HTTPS listener, and HTTP 301 redirect.
- Lab 11: `labs/11-iam-roles-policies-and-ec2-s3-access.md` — separate EC2 roles and S3 prefix permissions; see its outstanding GetObject test.
- Lab 12: S3 Versioning and Object Recovery — hands-on completed; exact cleanup of all test versions/markers was not independently verified.
- Lab 13: `labs/13-ebs-snapshot-and-ec2-recovery.md` — EBS snapshot recovery verified; two test volumes and one snapshot remain pending cleanup.

## Current AWS environment
- Region: `eu-north-1` (Stockholm).
- VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public app subnets: `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a) and `shopsphere-b` (`10.20.2.0/24`, eu-north-1b).
- Private DB subnets: `shopsphere-db-private-a` (`10.20.21.0/24`) and `shopsphere-db-private-b` (`10.20.22.0/24`).
- Two Ubuntu EC2 nodes run the ShopSphere Docker/Nginx static frontend and are registered in `shopsphere-tg` behind `shopsphere-alb`.
- ALB HTTP:80 redirects to HTTPS:443; HTTPS forwards to the target group using an imported self-signed certificate. ALB-to-target traffic is HTTP.
- RDS PostgreSQL is private and Single-AZ. Its subnet group spans two AZs, but the database is not Multi-AZ.
- Private S3 bucket: `shopsphere-storage-123564`, Block Public Access enabled, ACLs disabled, SSE-S3 default encryption.
- Server A uses `shopsphere-server-a-role`; Server B uses `shopsphere-server-b-role`. Both roles include `AmazonSSMManagedInstanceCore` plus their distinct S3 policy.
- Server A's policy is intended for `shopsphere/`; Server B's policy is intended for `shopsphere-backups/`. No permanent access keys were stored on the instances.
- No NAT Gateway or SSM VPC endpoints are deployed. App nodes remain in public subnets as a transitional learning design; inbound HTTP is restricted to the ALB security group.

## Verified limitations and open checks
- ShopSphere remains a static frontend; no application backend integration with RDS has been demonstrated.
- RDS is Single-AZ; two EC2 targets do not make the database highly available.
- The ALB incurs ongoing charges while provisioned. EC2, EBS, RDS, public IPv4, CloudWatch, S3 storage/requests, and data transfer may also incur charges.
- Lab 8 SNS subscription is confirmed, but an email from a real alarm transition has not been tested.
- Lab 11 Server A successful `GetObject` from `shopsphere/` has not been tested. Server A's list permission succeeded; the attempted backup-object read was denied as expected.

## Lab 13 resources pending cleanup
- Original 2 GiB test volume: `vol-0c2384b8b5bebc345`, mounted on Server A at `/mnt/shopsphere-data`.
- Recovery 2 GiB volume: `vol-0c74f2dc1fe35f761`, mounted read-only on Server A at `/mnt/shopsphere-recovery`.
- Snapshot: `snap-0c28138ba5ec38a62`.
- Server A: `i-04b94dbf824c50473`, AZ `eu-north-1a`.
- Unmount both paths, detach and delete only these two 2 GiB volumes, then delete the snapshot. Preserve both 8 GiB root volumes.

## Next action
Finish Lab 13 cleanup and verify deletion. Then begin Lab 14 — EC2-to-S3 File Backup and Cross-AZ Recovery using the existing private bucket and Server A/Server B IAM roles.

## Operating rules
- AWS infrastructure is Console-first in this iteration; do not use Terraform/AWS CLI to deploy infrastructure.
- Teach one manageable step at a time and wait for evidence/results.
- Explain potentially billable actions and cleanup before execution; obtain explicit approval.
- Do not claim a test or resource change without evidence.
- Never commit credentials, private keys, passwords, tokens, or sensitive logs.
- Only update this repository when the user explicitly asks.
