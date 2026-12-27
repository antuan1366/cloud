# Lab 04 — EC2 Security Baseline Review

**Status:** Partially completed; inspection completed, remediation deferred.
**Region:** `eu-north-1`.

## Objective
Review the security posture of the original ShopSphere EC2 host before expanding the environment.

## Scope and work performed
- Inspected the instance Security Group and inbound exposure.
- Reviewed the subnet Network ACL and relevant network path.
- Reviewed the instance IAM role state.
- Checked EBS volume encryption status.
- Inspected listening ports and host firewall status.
- Reviewed UFW configuration and package update state.
- Checked unattended-upgrades configuration.
- Discussed SSH access and the difference between network and host controls.

## Decisions and limitations
- This was a baseline inspection, not a full hardening exercise or formal security audit.
- Deeper SSH hardening was postponed.
- UFW configuration and advanced host firewall restrictions were deferred.
- EBS encryption migration was deferred.
- Detailed OS security auditing and advanced NACL restrictions were deferred to prioritize AWS architecture learning.
- No claim of compliance or complete remediation is made.

## Learning outcomes
- Distinguished Security Groups from subnet-level NACLs and host firewalls.
- Reviewed IAM instance permissions separately from network exposure.
- Identified storage encryption and operating-system maintenance as separate control areas.
- Established a list of hardening topics for a later focused exercise.

## Cost and follow-up
- No additional AWS resources were required for this inspection.
- Existing EC2, EBS, and public IPv4 charges may continue independently of this lab.
- Revisit the deferred controls in a dedicated EC2 security-hardening exercise.
