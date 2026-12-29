# Lab 15 — EC2 Replacement Using an AMI Across Availability Zones

## Objective
- Replace the original Server A without interrupting ShopSphere.
- Reuse a recoverable EC2 system image created from Server B's root EBS volume.
- Validate the replacement through Systems Manager, Docker, and the Application Load Balancer.

## Implementation
- Region: `eu-north-1`; source: Server B in `eu-north-1b`.
- Created a snapshot of Server B's 8 GiB gp3 root volume: `snap-01b7217a1af78ebdc`.
- Created AMI `ShopSphere-ServerB-Lab15-AMI` from the snapshot.
- Launched `shopsphere-server-c` from that AMI in `shopsphere-public-a`, AZ `eu-north-1a`.
- Server C used `t3.micro`, an 8 GiB gp3 root volume, `shopsphere-web-sg`, and `shopsphere-server-a-role`.
- The first launch had no Public IPv4 address and did not register in Systems Manager.
- The VPC has no NAT Gateway or SSM interface endpoints; the public subnet's Internet Gateway route alone did not provide outbound access without a public IPv4 address.
- Recreated Server C with Auto-assign Public IP enabled; SSM Session Manager connectivity then worked.

## Validation
- Server C received a new hostname: `ip-10-20-1-153`.
- `docker ps -a` showed `shopsphere-container` running from `shopsphere:1.0`, publishing TCP/80.
- `curl -I http://localhost` returned `HTTP/1.1 200 OK` from Nginx.
- Registered Server C in `shopsphere-tg`; its target health changed to `Healthy`.
- Tested the ShopSphere site through the ALB HTTPS endpoint; the user confirmed it loaded correctly.
- Kept Server A until Server C was healthy and the ALB test succeeded, then terminated Server A.
- User confirmed the final target group contained healthy Server B and Server C, with Server A removed.

## Cleanup and lessons
- Deregistered the temporary AMI and deleted its associated snapshot `snap-01b7217a1af78ebdc`; user confirmed cleanup.
- User also confirmed the remaining target/volume cleanup checks were clear.
- AMIs capture machine configuration and block-device mappings; they do not copy an instance's subnet, security groups, IAM role, or public-IP setting.
- EBS snapshots are regional; EBS volumes are AZ-scoped. The AMI allowed a new root volume to be created in the destination AZ.
- A snapshot of a running workload may be crash-consistent rather than application-consistent; database workloads need application-aware backup/quiescing.
- Public IPv4 allocation can incur ongoing charges. A private-subnet design could instead use appropriately configured SSM VPC endpoints or NAT, each requiring cost review.
- The replacement was validated as a static web node; this exercise did not prove database recovery or full application-level disaster recovery.
