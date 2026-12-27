# Lab 09 — Second EC2 Node and Application Load Balancer

**Status:** Two targets and ALB traffic behavior verified.
**Region:** `eu-north-1`.

## Objective
Add a second ShopSphere application node and distribute incoming HTTP application traffic through an AWS Application Load Balancer.

## Implementation
- Launched a second Ubuntu EC2 application node, `shopsphere-web-03`, in `eu-north-1b`.
- Installed Docker and Git and deployed the ShopSphere Nginx container image.
- Used Systems Manager Session Manager for administration.
- Created internet-facing ALB `shopsphere-alb` across public subnets in two Availability Zones.
- Created target group `shopsphere-tg` using HTTP port 80 and health check path `/`.
- Configured ALB security-group ingress for public HTTP/HTTPS.
- Restricted application-node HTTP ingress to the ALB security group.

## Validation
- Registered both EC2 instances as targets.
- Verified both targets reached Healthy state.
- Observed requests reaching both application nodes.
- Stopped the application container on one node and observed the website remain available through the ALB.
- Restarted the container and investigated target health until both targets were Healthy again.

## Architecture notes
- This is an active/active target group; it does not guarantee exactly 50/50 request distribution.
- ALB health checks determine whether a target is eligible to receive traffic.
- Two web targets do not make the Single-AZ RDS database highly available.
- The ALB is the intended public entry point; direct application-node HTTP access is restricted by Security Groups.

## Cost and limitations
- ALB incurs ongoing hourly and capacity-unit charges while provisioned.
- EC2, EBS, public IPv4, and data transfer may also incur charges.
- No Auto Scaling Group was created; both targets were managed as individual EC2 instances.
