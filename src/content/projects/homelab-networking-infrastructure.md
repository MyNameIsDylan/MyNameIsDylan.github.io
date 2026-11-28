---
category: "Infrastructure"
title: "Homelab Networking & Infrastructure"
summary: "Designed and deployed a private home server and network for hosting services, managing storage, and separating local network traffic."
technologies:
  - Proxmox VE
  - Docker
  - TrueNAS
  - Linux CLI
  - VLAN networking
featured: false
---

## Problem

I wanted a reliable way to manage home computing resources, host services, and keep shared storage accessible across a private network.

## Architecture

I deployed a home server using Proxmox VE to manage computing resources and Docker to run home services. A TrueNAS network-attached storage system provides shared storage. I also manage local routing, IP addressing, and VLAN isolation.

## Tech stack

Proxmox VE, Docker, TrueNAS, Linux command-line tools, and VLAN networking.

## Outcomes

The setup brings local services and network-attached storage into one privately managed environment, with network segmentation and storage redundancy as design goals. Detailed topology and configuration are intentionally not published.
