# @wedding30s/mcp

[![wedding30s/mcp MCP server](https://glama.ai/mcp/servers/wedding30s/mcp/badges/score.svg)](https://glama.ai/mcp/servers/wedding30s/mcp)

Official MCP (Model Context Protocol) plugin for [wedding30s](https://wedding30s.com). Lets AI assistants like Claude Desktop, Claude Code and Cursor draft a wedding invitation website.

Listed on [Smithery](https://smithery.ai/servers/lm-martinb/wedding30s) and [Glama](https://glama.ai/mcp/servers/wedding30s/mcp).

## Quick Setup

### Option 1: Remote URL (Recommended)

Most MCP clients support remote HTTP servers directly. Add this to your MCP configuration:

```json
{
  "mcpServers": {
    "wedding30s": {
      "url": "https://mcp.wedding30s.com/mcp"
    }
  }
}
```

### Option 2: npx from GitHub (for clients without remote HTTP support)

```json
{
  "mcpServers": {
    "wedding30s": {
      "command": "npx",
      "args": ["-y", "github:wedding30s/mcp"]
    }
  }
}
```

## Configuration by Client

### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "wedding30s": {
      "url": "https://mcp.wedding30s.com/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add wedding30s --transport http https://mcp.wedding30s.com/mcp
```

### Cursor

Add to your Cursor MCP settings:

```json
{
  "mcpServers": {
    "wedding30s": {
      "url": "https://mcp.wedding30s.com/mcp"
    }
  }
}
```

## Authorization

None. There is no account to connect and no credentials to store.

The only writing tool creates an **unpaid draft**, and publishing requires a human to complete a checkout in the browser. An assistant can prepare the site; it cannot put it live or spend money.

## Available Tools

| Tool | Description |
|------|-------------|
| `create_wedding_draft` | Create an unpaid wedding website draft. Returns a preview URL that works immediately and a checkout URL the human must follow to publish. Drafts are deleted after 7 days. |
| `list_templates` | List the available wedding website templates. |
| `get_pricing` | Get current pricing and what is included. |

### `create_wedding_draft` parameters

| Parameter | Required | Notes |
|---|---|---|
| `partner1_name`, `partner2_name` | yes | Full names |
| `date` | yes | `YYYY-MM-DD` |
| `location` | yes | City or place |
| `email` | yes | Receives the confirmation and the dashboard link |
| `venue` | no | |
| `template` | no | `classic-garden`, `minimal-white`, `romantic-blush`, `modern-dark` |
| `language` | no | `es` or `en` |
| `story` | no | |
| `maps_url` | no | Google Maps link to the venue |

## Pointing at another server

Set `WEDDING30S_MCP_URL` to override the endpoint. Useful against a local instance:

```bash
WEDDING30S_MCP_URL=http://localhost:3000/mcp npx github:wedding30s/mcp
```

## Support

- Site: https://wedding30s.com
- Email: support@wedding30s.com
