# Lab 01 — Deploy a Public Web Server on Amazon EC2

**Date:** 2026-12-18  
**Status:** Functionally completed; cleanup status not confirmed.

## Objective
Deploy a basic Linux web server in AWS, administer it remotely, and verify that it is reachable from the public internet.

## Environment
- AWS Region: Europe (Stockholm), `eu-north-1`.
- Used the account's existing default VPC, CIDR `172.31.0.0/16`.
- Inspected three default public subnets in Availability Zones `eu-north-1a`, `eu-north-1b`, and `eu-north-1c`.
- Selected a subnet in `eu-north-1a`, CIDR `172.31.16.0/20`.
- Confirmed the associated route table had `0.0.0.0/0` routed to an Internet Gateway.
- The selected subnet had automatic public IPv4 assignment disabled; a public address was assigned to the instance during launch.
- Launched an Ubuntu EC2 instance; the observed OS was Ubuntu 26.04.1 LTS (Resolute Raccoon).
- Created an EC2 key pair and retained the downloaded private key locally; no key material was added to GitHub.

## Implementation
- Connected to the instance using browser-based EC2 Instance Connect.
- Resolved an initial SSH connection failure by reviewing the instance's inbound access configuration.
- Refreshed the Ubuntu package index with `sudo apt update`.
- Installed Apache HTTP Server with `sudo apt install apache2 -y`.
- Checked the Apache service and confirmed it was running.
- Tested the local web server using curl; the HTTP response code was `200`.
- Allowed public HTTP access through the instance Security Group on TCP port 80.
- Opened the instance's public IPv4 address from an external browser.
- Confirmed that the Apache Ubuntu default page loaded successfully over HTTP.

## Concepts Practiced
- VPCs, CIDR ranges, subnets, Availability Zones, route tables, and Internet Gateways.
- Public subnet routing versus automatic public IPv4 assignment.
- EC2 instances, AMIs, key pairs, Security Groups, SSH, and EC2 Instance Connect.
- Linux package management, systemd service checks, Apache, HTTP, and curl.
- The difference between local service validation and external reachability.

## Limitations and Follow-up
- The website is the default Apache page; the ShopSphere application will be built later during the Docker and GitHub labs.
- The site uses HTTP only; HTTPS, DNS, TLS certificates, and production hardening were not part of this lab.
- This single EC2 instance is not a highly available architecture.
- EC2 compute, EBS storage, public IPv4, and data transfer may incur charges.
- Stop or termination status was not confirmed at lab completion; inspect the instance and related resources before the next deployment.
