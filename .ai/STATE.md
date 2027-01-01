# Current State

Last updated: 2027-01-01  
Status: Labs 1–3 and 5–16 completed in hands-on work; Lab 4 inspection completed with hardening deferred. Lab 17 AWS Backup was attempted but deferred to the end of the course after an IAM restore-role blocker; the user reports removing all Lab 17 configuration. Lab 11 has one explicitly unverified Server A GetObject success test. Lab 15 replacement and temporary AMI/snapshot cleanup were completed.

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
- Lab 13: `labs/13-ebs-snapshot-and-ec2-recovery.md` — EBS snapshot recovery verified; cleanup status was later reported complete by the user, but the exact old resource IDs were not independently rechecked in this session.
- Lab 14: EC2-to-S3 file backup and cross-AZ recovery — completed in hands-on work; a dedicated record has not yet been added to the repository.
- Lab 15: `labs/15-ec2-replacement-with-ami-across-az.md` — replaced Server A with Server C using an AMI created from Server B's root-volume snapshot; SSM, Docker, ALB health, and site access verified; temporary AMI/snapshot cleaned up.
- Lab 16: `labs/16-efs-and-nfs-shared-storage.md` — regional EFS mounted from Server B and Server C using NFSv4.1; shared read/write test passed; user reports filesystem deletion and client-side mount cleanup complete (not independently verified).
- Lab 17: Deferred to the end of the course. On-demand EC2 backup and recovery point were created/verified, but restore was blocked by AWS Backup IAM role creation/assumption. User reports removing all Lab 17 configuration; no restore was validated.
- Lab 18: Next — CloudTrail and Account Activity Auditing; begin with read-only Event History inspection.

## Current AWS environment
- Region: `eu-north-1` (Stockholm).
- VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Public app subnets: `shopsphere-public-a` (`10.20.1.0/24`, eu-north-1a) and `shopsphere-b` (`10.20.2.0/24`, eu-north-1b).
- Private DB subnets: `shopsphere-db-private-a` (`10.20.21.0/24`) and `shopsphere-db-private-b` (`10.20.22.0/24`).
- Server B in `eu-north-1b` and Server C in `eu-north-1a` run the ShopSphere Docker/Nginx static frontend and are registered in `shopsphere-tg` behind `shopsphere-alb`. Original Server A was terminated after Server C became healthy.
- Dedicated EC2 security groups: Server B `shopsphere-server-b-sg` (`sg-0914daea84d9f343b`); Server C `shopsphere-server-c-sg` (`sg-0d2da70ec9d68d77e`). Both allow HTTP/80 from `shopsphere-alb-sg` (`sg-0f5fa8f531604da91`). Old `shopsphere-app-sg` and `shopsphere-web-sg` resources were retained by user choice.
- Lab 16 EFS: `shopsphere-efs`, filesystem `fs-063c1a55c047da055`, Regional Standard/Bursting, encrypted at rest; mount targets in `eu-north-1a` and `eu-north-1b`. The user reports the filesystem was deleted and client-side mounts cleaned up; historical EFS SG `shopsphere-efs-sg` (`sg-0f9403c1793064964`) and its rules were not independently checked.
- ALB HTTP:80 redirects to HTTPS:443; HTTPS forwards to the target group using an imported self-signed certificate. ALB-to-target traffic is HTTP.
- RDS PostgreSQL is private and Single-AZ. Its subnet group spans two AZs, but the database is not Multi-AZ.
- Private S3 bucket: `shopsphere-storage-123564`, Block Public Access enabled, ACLs disabled, SSE-S3 default encryption.
- Server C uses `shopsphere-server-a-role`; Server B uses `shopsphere-server-b-role`. Both roles include `AmazonSSMManagedInstanceCore` plus their distinct S3 policy.
- Server A's policy is intended for `shopsphere/`; Server B's policy is intended for `shopsphere-backups/`. No permanent access keys were stored on the instances.
- No NAT Gateway or SSM VPC endpoints are deployed. App nodes remain in public subnets as a transitional learning design; inbound HTTP is restricted to the ALB security group.

## Verified limitations and open checks
- ShopSphere remains a static frontend; no application backend integration with RDS has been demonstrated.
- RDS is Single-AZ; two EC2 targets do not make the database highly available.
- The ALB incurs ongoing charges while provisioned. EC2, EBS, RDS, public IPv4, CloudWatch, S3 storage/requests, EFS storage/mount targets, and data transfer may also incur charges.
- Lab 8 SNS subscription is confirmed, but an email from a real alarm transition has not been tested.
- Lab 11 Server A successful `GetObject` from `shopsphere/` has not been tested. Server A's list permission succeeded; the attempted backup-object read was denied as expected.

## Current recovery and cleanup notes
- Lab 13 test-volume cleanup was reported complete by the user; the precise old volume/snapshot IDs were not rechecked during the Lab 15 closeout.
- Lab 15 snapshot `snap-01b7217a1af78ebdc` and AMI `ShopSphere-ServerB-Lab15-AMI` were deleted after Server C was validated.
- Original Server A was terminated only after Server C was Healthy in the ALB target group and the ALB website test succeeded.
- User confirmed the final target group and volume cleanup checks were clear.

## Next action
Begin Lab 18 — CloudTrail and Account Activity Auditing with read-only Event History inspection. Lab 17 AWS Backup is deferred to the end of the course. Retain existing ShopSphere EC2, ALB, RDS, and Security Group resources.

## Operating rules
- AWS infrastructure is Console-first in this iteration; do not use Terraform/AWS CLI to deploy infrastructure.
- Teach one manageable step at a time and wait for evidence/results.
- Explain potentially billable actions and cleanup before execution; obtain explicit approval.
- Do not claim a test or resource change without evidence.
- Never commit credentials, private keys, passwords, tokens, or sensitive logs.
- Only update this repository when the user explicitly asks.
