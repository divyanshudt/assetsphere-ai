# AssetSphere AI Architecture

## Overview
AssetSphere AI is an enterprise-grade multi-tenant platform for asset rental, operations, and AI-driven optimization.

## Domains
- Tenant lifecycle and subscriptions
- Asset inventory and maintenance
- Rental agreements and billing
- AI forecasting, recommendations, and support
- Security, observability, and tenant isolation

## Runtime services
- Web app: customer portal and product experience
- Admin app: operator console for platform oversight
- API service: REST endpoints for core operations
- AI service: forecasting and recommendation workflows
- Notification service: event-driven communications

## Data model
MongoDB stores tenants, assets, rentals, and AI insights. Redis supports caching and queueing. Redis + BullMQ is used for async jobs.

## Security principles
- JWT-based identity and RBAC
- Tenant isolation at the application layer
- Audit logging for critical actions
- Secret-driven configuration and environment validation
