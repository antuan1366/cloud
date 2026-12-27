# Lab 10 — HTTPS on the Application Load Balancer

**Status:** HTTPS listener and HTTP redirect tested.
**Region:** `eu-north-1`.

## Objective
Protect client-to-load-balancer traffic with TLS and redirect plain HTTP requests to HTTPS.

## Implementation
- Generated a self-signed certificate for the ALB DNS name.
- Included the ALB DNS name in the certificate Subject Alternative Name.
- Imported the certificate into AWS Certificate Manager for use by the ALB listener.
- Added an HTTPS listener on TCP 443 and forwarded requests to `shopsphere-tg`.
- Configured the HTTP listener on TCP 80 to redirect to HTTPS.
- Kept the target group protocol as HTTP on port 80.

## Validation
- Tested the HTTP listener and confirmed an HTTP 301 redirect to HTTPS.
- Tested the HTTPS endpoint using the ALB DNS name.
- Confirmed the certificate SAN matched the ALB DNS name.
- Browser trust warnings are expected because the certificate is self-signed.

## Security and limitations
- TLS protects the browser-to-ALB connection.
- ALB-to-EC2 target traffic remains HTTP; encryption is not end-to-end.
- The self-signed certificate is suitable for this learning exercise, not a trusted public production endpoint.
- No custom domain or publicly trusted ACM-issued certificate was configured.
- The certificate private key is not stored in this repository.

## Cost and follow-up
- The ALB continues to incur charges while provisioned.
- ACM public certificates are generally available without certificate charges, but this imported self-signed certificate and ALB use do not remove ALB runtime costs.
- Route 53/custom DNS and a trusted certificate remain later topics.
