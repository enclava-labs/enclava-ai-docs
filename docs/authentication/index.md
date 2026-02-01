---
sidebar_position: 3
---

# Authentication & API Keys

Manage access to Enclava's API with API keys and permissions.

## What You'll Learn

- [Creating API Keys](api-keys.md) - Generate and configure keys
- [Management](management.md) - Rotate and maintain keys
- [Permissions](permissions.md) - Control access and capabilities

## Authentication Methods

Enclava supports API key authentication for external client applications.

### API Key Authentication

**Used for**: External client applications

Include `Authorization: Bearer YOUR_API_KEY` header in requests.

```bash
curl -H "Authorization: Bearer en_xxxxxxxx" \
  http://localhost/api/v1/chat/completions
```

## Key Types

### Full Access Keys

- Access to all enabled features
- All available models
- Recommended for development and testing

### Restricted Keys

- Limited to specific models
- Can have budget limits
- Recommended for production deployments
- Can be scoped to specific features

## Security Best Practices

1. **Never Commit Keys** - Store in environment variables, not in code
2. **Use Specific Keys** - Create separate keys for different apps
3. **Rotate Regularly** - Revoke and regenerate keys periodically
4. **Monitor Usage** - Track which keys are using which resources
5. **Set Budgets** - Limit potential financial exposure
6. **Revoke Unused Keys** - Delete keys that are no longer needed

## Next Steps

- [Create Your First API Key](api-keys.md) - Start making API calls
- [OpenAI Compatible API](../openai-api/) - Use keys with standard clients
