# Lab 16 — Amazon EFS and NFS Shared Storage

## Objective
- Provide shared file storage for ShopSphere application nodes in different Availability Zones.
- Mount one regional Amazon EFS filesystem from Server B and Server C.
- Demonstrate shared reads and writes using NFSv4.1.

## Architecture and configuration
- Region: `eu-north-1`; VPC: `shopsphere-vpc` (`10.20.0.0/16`).
- EFS filesystem: `shopsphere-efs`, ID `fs-063c1a55c047da055`.
- Availability: Regional; storage class: Standard; throughput: Bursting; encryption at rest enabled.
- Mount targets were created in `eu-north-1a` (`shopsphere-public-a`) and `eu-north-1b` (`shopsphere-b`); both were reported Available.
- EFS security group: `shopsphere-efs-sg` (`sg-0f9403c1793064964`), allowing inbound NFS TCP/2049 from the old and new application-server security groups during migration.
- Dedicated Server B SG: `shopsphere-server-b-sg` (`sg-0914daea84d9f343b`).
- Dedicated Server C SG: `shopsphere-server-c-sg` (`sg-0d2da70ec9d68d77e`).
- ALB SG remains `shopsphere-alb-sg` (`sg-0f5fa8f531604da91`); both new EC2 SGs allow HTTP/80 from the ALB SG.
- The old `shopsphere-app-sg` and `shopsphere-web-sg` resources were retained; the user explicitly chose not to delete them.

## Implementation and validation
- Installed Ubuntu `nfs-common` on both EC2 instances.
- Created mount point `/mnt/shopsphere-efs` on both instances.
- Mounted `fs-063c1a55c047da055.efs.eu-north-1.amazonaws.com:/` using NFSv4.1 over TCP.
- `df -hT` and `mount` output confirmed the NFSv4 mount on Server B; the user reported equivalent successful results on Server C.
- Server B created `shared-test.txt` on the mounted filesystem.
- Server C read the same file and appended a second line.
- Server B then read the appended line, proving shared read/write visibility without copying files.
- The user confirmed ShopSphere remained available through the ALB and both target-group targets remained Healthy after the SG migration.

## Security, limitations, and cleanup
- EFS is shared file storage, not a backup: deleting or corrupting a shared file affects all clients.
- EFS uses NFS; Security Groups permit NFS TCP/2049 from the authorized EC2 security groups.
- The dedicated per-instance SGs were attached while the old SGs were retained during validation; old SG resources were not deleted.
- EFS storage, mount targets, and data transfer can incur charges while provisioned/in use.
- After the lab, the user reported deleting the EFS filesystem and completing client-side unmount cleanup. The deletion and mount state were not independently verified.
- The old Security Group resources were intentionally retained. Do not remove EC2, ALB, RDS, or retained Security Groups as part of this lab's cleanup.
