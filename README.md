# eSIMBoard MCP Server

Free, public, read-only **Model Context Protocol (MCP)** server for live travel eSIM price comparison across **227 destinations** and **9 live-synced providers** (17,700+ real API plans, zero guessed prices).

- **Website:** https://esimboard.com
- **MCP Endpoint (Streamable HTTP):** `https://esimboard.com/api/mcp`
- **Discovery Manifest:** https://esimboard.com/.well-known/mcp.json
- **OpenAPI 3.1 Schema:** https://esimboard.com/openapi.json
- **Open Global eSIM Price Index 2026:** https://esimboard.com/price-index (`https://esimboard.com/api/price-index`)
- **Verified Promo Codes:** https://esimboard.com/coupons

## Live-Synced Providers

Airalo · Breeze eSIM · CleanWhale eSIM · eSIM4Travel · eSIMbundle · MicroEsim · Roamless · Tutu eSIM · Voyafly

## Quick Setup

### Remote Streamable HTTP (Recommended — Claude, Cursor, Windsurf, ChatGPT)

```json
{
  "mcpServers": {
    "esimboard": {
      "url": "https://esimboard.com/api/mcp"
    }
  }
}
```

### Local stdio Bridge (Zero dependencies, Node.js 18+)

```json
{
  "mcpServers": {
    "esimboard": {
      "command": "node",
      "args": ["bin/esimboard-mcp.js"]
    }
  }
}
```

## Available Tools

| Tool | Description |
| --- | --- |
| `compare_country_esims` | Compare live travel eSIM plans across 9 providers for any country or region (`destination`, `min_gb`, `include_unlimited`, `sort_by`). |
| `find_cheapest_esim` | Find the single cheapest and best-value-per-GB eSIM plan for a destination and data tier (`destination`, `target_gb`). |
| `get_provider_profile` | Objective provider dossier: pros, cons, app requirement, hotspot policy, eKYC requirement, activation window, and sample pricing. |
| `list_destinations` | List available countries and regions with live plan counts, provider counts, and lowest starting price in USD. |

## License

MIT — Operated by [eSIMBoard](https://esimboard.com) (Clean Whale Sp. z o.o.).
