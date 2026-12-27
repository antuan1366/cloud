# Lab 06 — ShopSphere EC2 and Private RDS Deployment

**Status:** Core deployment and connectivity tests completed.
**Region:** `eu-north-1`.

## Objective
Deploy the ShopSphere application host and a private managed PostgreSQL database inside the custom VPC.

## Compute and database
- Launched Ubuntu EC2 application host `shopsphere-web-02` in the custom VPC.
- Used Systems Manager Session Manager for administration.
- Deployed the ShopSphere web workload in Docker.
- Created a DB subnet group using the two private DB subnets in separate Availability Zones.
- Created private Amazon RDS for PostgreSQL, Single-AZ, instance class `db.t3.micro`.
- Database storage was configured as 20 GiB gp3.
- Public accessibility was disabled.
- Applied a database Security Group restricting PostgreSQL access to the application Security Group.

## Database access validation
- Verified EC2-to-RDS connectivity on TCP 5432.
- Verified PostgreSQL TLS using `verify-full`.
- Created dedicated database role `shopsphere_app`, schema `app`, and table `app.products`.
- Inserted and queried two sample records.

## Architecture and limitations
- The DB subnet group spans two AZs; the RDS deployment itself is Single-AZ.
- The static ShopSphere frontend is not connected to a production backend using this database.
- No database replication or Multi-AZ failover was implemented.
- The application and database remain separate components; resource existence alone does not prove application integration.

## Cost and follow-up
- EC2, EBS, RDS instance runtime, database storage, backups, and public IPv4 may incur charges.
- RDS is not free merely because it is a small instance; review actual account pricing and usage.
- Database credentials and connection secrets are intentionally excluded from this document.
