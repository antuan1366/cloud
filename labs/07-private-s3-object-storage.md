# Lab 07 — Private S3 Object Storage

**Status:** Basic bucket configuration and object upload completed.
**Region:** `eu-north-1`.

## Objective
Create a private object-storage location for ShopSphere files and future backup exercises.

## Bucket configuration
- Created bucket `shopsphere-storage-123564`.
- Kept S3 Block Public Access enabled.
- Used Bucket owner enforced object ownership with ACLs disabled.
- Confirmed default server-side encryption using SSE-S3.
- Object Lock was not enabled.
- Bucket versioning was not enabled during this initial storage lab.

## Practical work
- Uploaded a test object through the S3 Console.
- Reviewed bucket and object navigation.
- Introduced bucket names, object keys, prefixes, and the difference between folders in a console and S3 object-key prefixes.
- Kept the bucket private; no public website or public object access was configured.

## Security and limitations
- A private bucket is not a complete backup strategy by itself.
- Encryption at rest does not replace authorization controls or recovery testing.
- Versioning, lifecycle retention, IAM role access, and restore behavior were left for later scenarios.
- No claim is made that the ShopSphere application was integrated with this bucket at this stage.

## Cost and follow-up
- S3 storage, requests, retrieval, and data transfer can incur charges.
- Review object retention and remove test data when it is no longer needed.
- The next storage recovery exercise will add versioning and test restoration of prior object versions.
