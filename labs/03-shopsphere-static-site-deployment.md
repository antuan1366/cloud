# Lab 03 — Deploy the ShopSphere Static Storefront

**Date:** 2026-12-18  
**Status:** Public HTTP deployment verified; HTTPS and production hardening not implemented.

## Objective
Publish the ShopSphere static storefront from the project GitHub repository on the existing EC2 web server.

## Source and Environment
- Repository: `antuan1366/cloud`, branch `main`.
- Source commit deployed: `4d1a477` (`Add ShopSphere storefront demo`).
- AWS Region: Europe (Stockholm), `eu-north-1`.
- Reused the existing Ubuntu EC2 instance and host Apache HTTP Server.
- No additional AWS resources were created for this deployment.

## Implementation
- Verified Git was installed on the EC2 instance.
- Cloned the GitHub repository into `/home/ubuntu/cloud`.
- Confirmed the `apps/shopsphere` directory contained `index.html`, `styles.css`, `app.js`, and `README.md`.
- Inspected `/var/www/html` before deploying; it contained only the default Apache index page.
- Copied the ShopSphere static files into `/var/www/html/`.
- Validated Apache configuration with `apache2ctl configtest`; result: `Syntax OK`.
- Reloaded Apache successfully using systemd.
- Tested `http://127.0.0.1/` with curl; Apache returned `HTTP 200 OK`.
- Opened the EC2 public IPv4 address over HTTP port 80 from an external browser.
- User confirmed that the ShopSphere website was accessible from the internet.

## Architecture and Security Notes
- Host Apache serves the storefront on TCP port 80.
- The separate Docker Apache test container remains bound to `127.0.0.1:8080`.
- The deployment uses one EC2 instance and is not highly available.
- The site is a frontend demo; it has no backend, database, payment processing, or customer-data storage.
- Checkout is intentionally disabled; do not enter real customer information.
- Traffic uses HTTP only; credentials and sensitive data must not be submitted.

## Remaining Work and Cost
- HTTPS, DNS, TLS certificate management, application hardening, and automated deployment are future improvements.
- EC2 compute, EBS storage, public IPv4, and data transfer may incur charges.
- No new AWS resources were created; review instance and storage costs and stop the instance when appropriate.
