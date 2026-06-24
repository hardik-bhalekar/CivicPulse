# Security Policy

## Authentication & Authorization
- **Users**: Citizens, Officers, Admins.
- **Row Level Security (RLS)** in Supabase PostgreSQL:
  - **Citizen**: Can only access own reports.
  - **Officer**: Can access assigned issues.
  - **Admin**: Full access.

## Reporting a Vulnerability
Please report any security vulnerabilities to security@civicpulse.app.
