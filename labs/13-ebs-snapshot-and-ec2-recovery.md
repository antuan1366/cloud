# Lab 13 — EBS Snapshot and EC2 Recovery

## Objective
- Demonstrate block-level backup and recovery for a non-root EBS data volume.
- Validate that an EBS snapshot can restore files after simulated data loss.

## Implementation
- Region: `eu-north-1`; Server A: `i-04b94dbf824c50473`, AZ `eu-north-1a`.
- Created encrypted `gp3` data volume `vol-0c2384b8b5bebc345`, size 2 GiB.
- Attached it to Server A; Linux identified it as `/dev/nvme1n1`.
- Created an `ext4` filesystem and mounted it at `/mnt/shopsphere-data`.
- Created `backup-test/important.txt` and `backup-test/details.txt`.
- Ran `sync` before creating the snapshot; no further test-file writes were made.
- Created snapshot `snap-0c28138ba5ec38a62`; user confirmed status `Completed`.
- Deleted the two test files from the original volume to simulate data loss.
- Created recovery volume `vol-0c74f2dc1fe35f761` from the snapshot in `eu-north-1a`.
- Attached the recovery volume to Server A; Linux identified it as `/dev/nvme2n1`.
- Mounted recovery volume read-only at `/mnt/shopsphere-recovery`.

## Validation
- Both original files were visible on the recovery volume.
- Both file contents matched the pre-snapshot test content.
- Recovery from the EBS snapshot was successfully demonstrated.
- Copying the recovered files back to the original volume was intentionally skipped.
- Attaching a recovery volume to Server B in `eu-north-1b` was discussed but not performed.
- EBS snapshots are regional; EBS volumes are AZ-scoped and must be created in the target instance's AZ.

## Limitations, cost, and cleanup
- This was a simple filesystem test, not an application-consistent database backup.
- A `sync` and no-write pause were sufficient for this static test; live databases need application-aware quiescing/backup procedures.
- Both 2 GiB test volumes and the snapshot may incur storage charges until deleted.
- Cleanup is pending: unmount both filesystems, detach both test volumes, delete both volumes, then delete the test snapshot.
- Do not delete or modify either 8 GiB EC2 root volume.
- Cleanup completion must be verified in the EC2 console before this lab is marked fully closed.
