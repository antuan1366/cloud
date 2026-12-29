# Latest Session Handoff

Date: 2026-12-29  
Session: Completed Lab 15 — EC2 replacement using an AMI created from Server B's root-volume snapshot.

## Current learning goal
Continue building practical AWS Cloud Engineering capability through ShopSphere. Teach one manageable step at a time, verify results, and obtain explicit approval before consequential AWS operations.

## Lab 15 — completed
- Source instance: Server B in `eu-north-1b`; its 8 GiB gp3 root volume was snapshotted as `snap-01b7217a1af78ebdc`.
- Created AMI `ShopSphere-ServerB-Lab15-AMI` from that snapshot.
- Launched Server C from the AMI in `shopsphere-public-a`, AZ `eu-north-1a`, with `t3.micro`, 8 GiB gp3, `shopsphere-web-sg`, and `shopsphere-server-a-role`.
- First Server C launch had only a private IPv4 address and did not register in SSM. This VPC has no NAT Gateway or SSM VPC endpoints. Recreating Server C with Auto-assign Public IP enabled restored SSM connectivity.
- SSM Session Manager connection to the replacement was confirmed.
- Server C hostname was `ip-10-20-1-153`.
- `docker ps -a` showed `shopsphere-container` running from `shopsphere:1.0`, with TCP/80 published.
- `curl -I http://localhost` returned `HTTP/1.1 200 OK`.
- Registered Server C in `shopsphere-tg`; its target status became Healthy.
- User confirmed the ShopSphere site loaded through the ALB HTTPS endpoint.
- Only after successful validation, user terminated original Server A.
- User confirmed final target group had Server B and Server C Healthy, Server A was removed, and volume cleanup checks were clear.
- User deregistered the temporary AMI and deleted its associated snapshot; cleanup was confirmed.
- No current Server C instance ID or public IPv4 address was recorded in this handoff.

## Current AWS architecture
- Region: `eu-north-1`; VPC: `shopsphere-vpc`, CIDR `10.20.0.0/16`.
- Server B: `eu-north-1b`, role `shopsphere-server-b-role`.
- Server C: `eu-north-1a`, role `shopsphere-server-a-role`.
- Server B and Server C are the two active ShopSphere targets behind `shopsphere-alb` in target group `shopsphere-tg`.
- ALB HTTP:80 redirects to HTTPS:443; HTTPS forwards to the target group. The certificate is self-signed and ALB-to-target traffic remains HTTP.
- Application nodes are in public subnets; inbound HTTP is restricted to the ALB security group. No NAT Gateway or SSM VPC endpoints are deployed. Server C requires a public IPv4 address for its current SSM connectivity path.
- RDS PostgreSQL remains private and Single-AZ. ShopSphere is still a static frontend; backend integration with RDS has not been demonstrated.
- S3 bucket `shopsphere-storage-123564` remains private with versioning enabled and dedicated EC2 IAM roles/policies.

## Known gaps and caveats
- Lab 11 successful Server A GetObject from `shopsphere/` remains unverified; Server A has since been terminated. Do not describe that test as passed.
- Lab 12 exact cleanup of every version/delete marker was not independently verified.
- Lab 13 cleanup was reported complete, but the old test resource IDs were not independently rechecked during this session.
- The ALB, RDS, EC2, EBS, public IPv4 addresses, CloudWatch, S3, and other retained services may continue to incur charges.
- A snapshot of a running server may be crash-consistent rather than application-consistent. The Lab 15 workload was a static Nginx container, not a transactional database.
- AMIs do not preserve instance networking, IAM role, Security Groups, or public-IP configuration; these must be selected separately at launch.

## Next session
Begin Lab 16 — Amazon EFS and NFS Shared Storage. Review the roadmap and current AWS state, then start with read-only inspection. Explain EFS storage, throughput, mount-target and data-transfer cost drivers; obtain explicit approval before creating resources.

## Operating constraints
- AWS infrastructure deployment remains Console-first; use commands inside EC2 for OS/application work and validation.
- Explain costs, security implications, and cleanup before potentially billable changes; obtain explicit approval.
- Never commit credentials, passwords, tokens, private keys, or sensitive logs.
- Update repository files only when explicitly authorized.
