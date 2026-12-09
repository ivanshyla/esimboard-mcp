# eSIMBoard MCP Server

[![Live MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-2563eb)](https://esimboard.com/api/mcp)
[![Zero Auth](https://img.shields.io/badge/Auth-None%20Required-10b981)](https://esimboard.com/ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](./LICENSE)

Public Model Context Protocol (MCP) server and zero-dependency stdio bridge for **[eSIMBoard.com](https://esimboard.com)** — an independent, real-time travel eSIM price comparison database with a strict **Zero Guessed Prices** policy.

- **14,000+ live API plans** across **223 countries & regional bundles**
- **7 live-synced providers:** Airalo, CleanWhale eSIM, Roamless, eSIM4Travel, Breeze eSIM (eSIMGo), MicroEsim, Voyafly
- **Zero API key required** — free, read-only public endpoint (`https://esimboard.com/api/mcp`)
- Supports **Streamable HTTP** (`JSON-RPC 2.0`), **ChatGPT Apps SDK Skybridge** widget, and **OpenAPI 3.1** (`https://esimboard.com/openapi.json`)

---

## Option 1: Remote Streamable HTTP (Recommended — No Install)

Point any MCP client that supports remote HTTP servers directly to:

```
https://esimboard.com/api/mcp
```

### Claude Code / Cursor / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "esimboard": {
      "url": "https://esimboard.com/api/mcp"
    }
  }
}
```

## Option 2: Local `stdio` Bridge (Claude Desktop & Legacy MCP Clients)

Zero dependencies, Node.js 18+:

```json
{
  "mcpServers": {
    "esimboard": {
      "command": "npx",
      "args": ["-y", "github:ivanshyla/esimboard-mcp"]
    }
  }
}
```

---

## Available MCP Tools

| Tool | Description |
| :--- | :--- |
| `compare_country_esims` | Compare live travel eSIM plans for any country or region (`destination`, `min_gb`, `max_price_usd`, `voice_only`, `no_app`, `no_ekyc`, `sort_by`). |
| `find_best_esim_deal` | Find the single cheapest total-price or lowest price-per-GB eSIM plan for a destination and trip length. |
| `list_esim_providers` | List all tracked eSIM providers with live plan counts, app requirements, hotspot rules, and activation windows. |
| `search_destinations` | Search supported countries and regional bundles by name or ISO-2 code. |

## Free Embeddable Blogger Widget & REST API

- **Free Embed Widget:** [https://esimboard.com/embed](https://esimboard.com/embed) (`<iframe>` live price tables for travel blogs)
- **Public JSON Compare API:** `https://esimboard.com/api/compare?country=JP&min_gb=10`
- **OpenAPI 3.1 Spec:** `https://esimboard.com/openapi.json`
- **MCP Manifest:** `https://esimboard.com/.well-known/mcp.json`

## License

MIT — maintained by [eSIMBoard.com](https://esimboard.com) (CleanWhale Group).
