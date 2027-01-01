# Latest Session Handoff

Date: 2027-01-01  
Session: Lab 17 AWS Backup Centralized Protection attempted and deferred; next is Lab 18 CloudTrail.

## Lab 17 — AWS Backup Centralized Protection (deferred)

- Created Backup Vault: `shopsphere-lab17-vault`, using the default AWS Backup key.
- Created Backup Plan: `shopsphere-lab17-plan`, daily backup rule `shopsphere-daily-rule`, one-day retention.
- Resource assignment: `shopsphere-server-c-assignment`, targeting Server C.
- An on-demand EC2 backup was run. The user confirmed the Backup Job reached Completed and a Recovery Point appeared in the vault.
- Restore was not completed. The first error was that the selected role could not be assumed by AWS Backup; selecting one of the EC2 roles was incorrect because those roles are for the EC2 instances, not the AWS Backup service. A later attempt reported that AWS Backup could not automatically create a role and required a custom role.
- The user decided to defer this lab until the end of the course and reported removing all Lab 17 configuration.
- Treat removal as user-reported, not independently verified. Do not ask the user to recheck it now. Do not claim a successful restore.
- Revisit Lab 17 at the end of the course. Create/use a dedicated AWS Backup service role with the correct trust relationship and restore permissions, then repeat backup and restore validation.

## Lab 16 — EFS cleanup status

- Lab 16 hands-on work and shared NFSv4.1 read/write validation were completed.
- The user reports deleting the EFS filesystem and completing the client-side mount cleanup.
- The exact AWS deletion and client mount state were not independently verified. Do not ask for more cleanup details unless a later task depends on them.
- Old Security Group resources were intentionally retained by user choice.

## Current ShopSphere environment

- Region: `eu-north-1`; VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Server B in `eu-north-1b` and Server C in `eu-north-1a` run the ShopSphere static frontend behind `shopsphere-alb`.
- Dedicated instance SGs: `shopsphere-server-b-sg` and `shopsphere-server-c-sg`; ALB SG: `shopsphere-alb-sg`.
- RDS PostgreSQL remains private and Single-AZ. ShopSphere is still a static frontend; no backend integration with RDS has been demonstrated.
- No NAT Gateway or SSM VPC endpoints are deployed. Application nodes remain in public subnets as a transitional learning design.
- The ALB, EC2, EBS, RDS, public IPv4, CloudWatch, S3, and data transfer may continue to incur charges.

## Next session — Lab 18

**CloudTrail and Account Activity Auditing**

Begin with read-only inspection of CloudTrail Event History in `eu-north-1`:
- Identify management events and their event source/name.
- Inspect who performed a selected ShopSphere resource action, when, and whether it succeeded.
- Understand event details, identity fields, source IP, and affected resources.
- Explain the distinction between Event History and a configured trail.
- Review S3 storage, data event, and retention costs before proposing trail creation or enabling data events.
- Do not create or modify AWS resources until the user approves after cost review.

## Operating constraints

- AWS infrastructure is Console-first; use commands inside EC2 for OS/application work and validation.
- Teach one manageable step at a time and wait for the user's result.
- Explain costs and cleanup before potentially billable changes; obtain explicit approval.
- Never commit credentials, passwords, tokens, private keys, or sensitive logs.
- Update repository files only when explicitly authorized.
