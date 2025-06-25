# Configuration Templates

This directory contains configuration template files for various services.

## Files

### `cloudflare-config-template.yml`
Template configuration for Cloudflare tunnel setup. This file contains:
- Tunnel configuration settings
- Ingress rules for routing traffic
- SSL/TLS configuration options

### `simple-config-template.yml`
Simplified configuration template for basic deployments. This file contains:
- Basic service configuration
- Minimal routing rules
- Default security settings

## Usage

1. Copy the appropriate template file
2. Rename it to remove the `-template` suffix
3. Fill in your specific values (API keys, domains, etc.)
4. Place the configured file in the appropriate location for your deployment

## Security Note
⚠️ **Never commit actual configuration files with real API keys or secrets to version control!**

These template files are safe to commit as they contain placeholder values only. Always use environment variables or secure configuration management for production deployments.
