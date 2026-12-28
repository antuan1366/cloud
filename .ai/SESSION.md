# Latest Session Handoff

Date: 2026-12-28  
Session: Completed Lab 13 EBS Snapshot and EC2 Recovery validation; cleanup pending.

## Current learning goal
Build practical AWS Cloud Engineering capability through the evolving ShopSphere environment. Continue with hands-on, one-step-at-a-time lessons and verify every operation before declaring it complete.

## Completed recent labs
- Lab 11: Dedicated IAM roles and S3 prefix permissions for Server A and Server B. Server A successful GetObject from the intended `shopsphere/` prefix remains unverified.
- Lab 12: S3 Versioning and Object Recovery. Versioning, object versions, delete markers, and restoration were exercised. The user reported deleting unnecessary test files; exact cleanup of all versions/markers was not independently verified.
- Lab 13: EBS Snapshot and EC2 Recovery. A 2 GiB encrypted gp3 data volume was mounted on Server A; two test files were created; snapshot `snap-0c28138ba5ec38a62` completed; after deleting the test files, a recovery volume was created and both original files were successfully read from it.

## Lab 13 resources still requiring cleanup
- Original test volume: `vol-0c2384b8b5bebc345`, mounted at `/mnt/shopsphere-data`.
- Recovery volume: `vol-0c74f2dc1fe35f761`, mounted read-only at `/mnt/shopsphere-recovery`.
- Snapshot: `snap-0c28138ba5ec38a62`.
- Server A: `i-04b94dbf824c50473`, AZ `eu-north-1a`.
- Unmount both paths, detach and delete only these two 2 GiB volumes, then delete the snapshot. Do not touch either 8 GiB root volume.
- The files were validated on the recovery volume; copying them back to the original volume was intentionally skipped.
- Recovery volume was not attached to Server B. Server B is in `eu-north-1b`; volumes must be created in the target instance's AZ from the regional snapshot.

## Current AWS architecture
- Region: `eu-north-1`; VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Server A: `i-04b94dbf824c50473`, AZ `eu-north-1a`, dedicated role `shopsphere-server-a-role`.
- Server B: `i-0e5ef0ccb29887f3c`, AZ `eu-north-1b`, dedicated role `shopsphere-server-b-role`.
- Private S3 bucket: `shopsphere-storage-123564`, Block Public Access enabled, ACLs disabled, SSE-S3 default encryption, versioning enabled.
- Server A's intended S3 access is read-only under `shopsphere/`; Server B's intended access is backup write/list under `shopsphere-backups/`. Review actual policy permissions before Lab 14; do not assume Server A can upload or Server B can read.
- Two ShopSphere EC2 nodes remain behind the ALB. RDS PostgreSQL remains private and Single-AZ. The frontend is static and has no demonstrated backend integration with RDS.

## Next learning objective — Lab 14
EC2-to-S3 File Backup and Cross-AZ Recovery:
- Use Server A's IAM role to back up selected files to the existing private S3 bucket.
- Use Server B's IAM role to retrieve and restore files in the other AZ.
- Inspect/adjust least-privilege IAM policies only after explaining required permissions and obtaining approval for changes.
- Validate file integrity with checksums and simulate recovery without relying on Server A.
- Explain that S3 object access is regional and not constrained by EBS AZ placement.

## Operating constraints
- AWS infrastructure deployment remains Console-first; use EC2 shell commands for OS work and validation.
- Teach one manageable step at a time and wait for evidence.
- Explain potential costs, security implications, and cleanup before billable changes; obtain explicit approval.
- Never commit credentials, passwords, tokens, private keys, or sensitive logs.
- CloudFront and WAF remain postponed; Global Accelerator follows multi-Region foundations.
- Update repository files only when explicitly authorized.
