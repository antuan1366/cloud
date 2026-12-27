# Lab 05 — Custom VPC and Network Foundations

**Status:** Completed.
**Region:** `eu-north-1` (Stockholm).

## Objective
Build an isolated ShopSphere network and understand subnet routing and security boundaries.

## VPC and subnets
- Created VPC `shopsphere-vpc` with CIDR `10.20.0.0/16`.
- Created public subnet `shopsphere-public-a`, `10.20.1.0/24`, in `eu-north-1a`.
- Created private DB subnet `shopsphere-db-private-a`, `10.20.21.0/24`, in `eu-north-1a`.
- Created private DB subnet `shopsphere-db-private-b`, `10.20.22.0/24`, in `eu-north-1b`.
- Attached Internet Gateway `shopsphere-igw` to the VPC.

## Routing and security
- Created a public route table with the local route and default route to the Internet Gateway.
- Created a private route table with only the local VPC route.
- Associated the public and private route tables with their intended subnets.
- No NAT Gateway was created.
- Created public and private Network ACLs.
- Created initial web and database Security Groups.
- Created EC2 role `shopsphere-ec2-ssm-role` with `AmazonSSMManagedInstanceCore`.

## Validation and concepts
- Reviewed how the Internet Gateway and route table make a subnet internet-routable.
- Distinguished public IP assignment from public subnet routing.
- Reviewed stateful Security Groups versus stateless NACLs and return traffic.
- Confirmed the private DB subnets had no default internet route.
- The public subnet automatic public IPv4 assignment remained disabled; a public address could be explicitly assigned at instance launch.

## Limitations and cost
- This lab established network foundations; later labs added application and database resources.
- No NAT Gateway was deployed, avoiding its hourly and data-processing charges.
- VPC, subnets, route tables, IGW, Security Groups, and NACLs do not carry the same hourly cost profile as NAT or compute services.
