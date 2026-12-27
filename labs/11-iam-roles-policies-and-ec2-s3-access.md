# Lab 11 — IAM Roles, Policies, and EC2-to-S3 Access

**Date:** 2026-12-27  
**Status:** Core role separation and selected allow/deny tests verified; one read test remains unverified.

## Objective
Give two ShopSphere EC2 instances different, least-privilege S3 permissions without storing permanent AWS access keys on either host.

## IAM design
- Created customer-managed policy `ShopSphereServerA-S3-ReadOnly` for the application prefix.
- Created customer-managed policy `ShopSphereServerB-S3-Backup` for the backup prefix.
- Created roles `shopsphere-server-a-role` and `shopsphere-server-b-role`.
- Each role trusts the EC2 service and includes `AmazonSSMManagedInstanceCore`.
- Replaced the prior shared role on each EC2 with its dedicated role.
- Verified Session Manager connectivity remained functional on both instances.

## Validation
- Used IMDSv2 to verify the role attached to Server A.
- Used `aws sts get-caller-identity` to verify the assumed-role ARN on both servers.
- Server A successfully listed the `shopsphere/` prefix.
- Server A was denied listing `shopsphere-backups/`.
- Server B successfully uploaded `backup-test.txt` to `shopsphere-backups/`.
- Server B successfully listed the uploaded backup object.
- Server B was denied listing `shopsphere/`.
- Server A's attempted download from `shopsphere-backups/` returned HTTP 403, as expected.

## Outstanding validation and limitations
- A direct Server A `GetObject` success test from `shopsphere/` was not completed because the test object was placed in the backup prefix rather than the application prefix.
- Do not interpret the empty successful list of `shopsphere/` as proof of object download permission.
- The exact effective permission set should be reviewed again before production use; no bucket policy or VPC endpoint policy exercise was included.

## Cost and security notes
- Basic IAM roles and policies do not add a per-role charge.
- S3 requests, storage, and data transfer may incur charges.
- No long-lived AWS access keys were entered or stored on the EC2 instances.
