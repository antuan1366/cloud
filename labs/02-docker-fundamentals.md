# Lab 02 — Docker Fundamentals on EC2

**Date:** 2026-12-18  
**Status:** Core exercises completed; cleanup status not confirmed.

## Objective
Install Docker on the existing ShopSphere EC2 instance and run a basic web-server container without creating additional AWS infrastructure.

## Environment
- AWS Region: Europe (Stockholm), `eu-north-1`.
- Reused the Ubuntu 26.04.1 LTS EC2 instance from Lab 01.
- Installed Docker Engine, Docker CLI, containerd, Buildx, and the Docker Compose plugin.
- Verified Docker Engine version 29.10.2 and Compose version 5.8.1.

## Implementation and Validation
- Configured Docker's official Ubuntu APT repository and signing key.
- Installed Docker packages using APT.
- Ran the official `hello-world` image successfully.
- Pulled the official `httpd:2.4` image.
- Created and started a container named `shopsphere-web-container`.
- Published container port 80 to host loopback port 8080 (`127.0.0.1:8080:80`).
- Confirmed the container was running with `docker ps`.
- Confirmed the host could retrieve the container's Apache test page using curl.
- Verified Docker published port 8080 only on loopback, not on all network interfaces.

## Concepts Practiced
- Docker Engine, images, containers, image pulls, and container lifecycle.
- Container port publishing and the distinction between host and container ports.
- Local-only port binding as a way to avoid exposing a test container directly.
- Running a containerized HTTP server alongside the host Apache service.

## Limitations and Follow-up
- This was a single-host container exercise, not an ECS, EKS, or highly available deployment.
- The container was intentionally bound to loopback port 8080.
- The ShopSphere website was later deployed using the host Apache service on port 80; this container remained separate.
- EC2 compute, EBS storage, public IPv4, and data transfer may incur charges.
- Container cleanup and EC2 stop/termination status were not confirmed at lab completion.
