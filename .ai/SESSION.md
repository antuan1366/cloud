# Latest Session Handoff

Date: 2027-01-01  
Session: Completed Lab 16 — Amazon EFS and NFS Shared Storage; AWS cleanup remains pending.

## Lab 16 — completed and documented
- Created regional EFS filesystem `shopsphere-efs`, ID `fs-063c1a55c047da055`, in `eu-north-1`.
- Configuration: Regional availability, Standard storage, Bursting throughput, encryption at rest enabled.
- Two mount targets were reported Available: `eu-north-1a` in `shopsphere-public-a`, and `eu-north-1b` in `shopsphere-b`.
- EFS SG: `shopsphere-efs-sg` (`sg-0f9403c1793064964`).
- Dedicated Server B SG: `shopsphere-server-b-sg` (`sg-0914daea84d9f343b`); dedicated Server C SG: `shopsphere-server-c-sg` (`sg-0d2da70ec9d68d77e`).
- Both new instance SGs allow HTTP/80 from ALB SG `shopsphere-alb-sg` (`sg-0f5fa8f531604da91`).
- New dedicated SGs were attached to their respective instances; old `shopsphere-app-sg` (`sg-03b6ca8c7ae74047f`) and `shopsphere-web-sg` (`sg-088d1e3a6856c24e7`) were detached from their respective instances after validation. The old SG resources were intentionally retained.
- EFS SG inbound rules were expanded to include NFS TCP/2049 from both new SGs; old SG source rules were retained. User chose not to delete old SG resources.
- Installed `nfs-common` on both Ubuntu EC2 instances and created `/mnt/shopsphere-efs`.
- Both instances mounted `fs-063c1a55c047da055.efs.eu-north-1.amazonaws.com:/` with NFSv4.1 over TCP.
- Server B created `shared-test.txt`; Server C read and appended to it; Server B read the appended content. Shared read/write behavior was demonstrated.
- User confirmed ShopSphere remained available through the ALB and both target-group targets remained Healthy after the SG migration.
- Lab record created: `labs/16-efs-and-nfs-shared-storage.md`.

## Cleanup still required
- EFS filesystem and mount targets remain deployed and can continue to incur charges.
- Unmount EFS from Server B and Server C.
- Optionally remove `shared-test.txt` before deleting the filesystem.
- Delete the EFS filesystem; verify its mount targets are removed with it.
- Do not delete EC2 instances, ALB, RDS, or the retained old Security Group resources as part of Lab 16 cleanup.
- The `nfs-common` package and empty mount-point directories can remain on the EC2 instances; they do not incur a separate AWS service charge.

## Current architecture
- Region: `eu-north-1`; VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Server B in `eu-north-1b`; Server C in `eu-north-1a`; both are active ShopSphere targets behind `shopsphere-alb`.
- Dedicated instance SGs: `shopsphere-server-b-sg` and `shopsphere-server-c-sg`; ALB SG: `shopsphere-alb-sg`.
- EFS SG and filesystem remain until cleanup is completed.
- RDS PostgreSQL remains private and Single-AZ. ShopSphere is still a static frontend; no backend integration with RDS has been demonstrated.
- No NAT Gateway or SSM VPC endpoints are deployed. Application nodes remain in public subnets as a transitional learning design.

## Next session
Finish Lab 16 cleanup, then continue with the next approved scenario in `.ai/LEARNING_ROADMAP.md`.

## Operating constraints
- AWS infrastructure deployment remains Console-first; use commands inside EC2 for OS/application work and validation.
- Explain costs and cleanup before potentially billable changes; obtain explicit approval.
- Never commit credentials, passwords, tokens, private keys, or sensitive logs.
- Update repository files only when explicitly authorized.
