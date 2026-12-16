# eSIMBoard MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-ivanshyla-esimboard-mcp-e8b85328/badge.svg)](https://www.tensorblock.co/mcp/servers/github-ivanshyla-esimboard-mcp-e8b85328)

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
| `compare_country_esims` | Compare live travel eSIM plans across 7 providers for any country or region (`destination`, `min_gb`, `include_unlimited`, `sort_by`). |
| `find_cheapest_esim` | Find the single cheapest and best-value-per-GB eSIM plan for a destination and target data tier (`destination`, `target_gb`). |
| `get_provider_profile` | Get an objective provider dossier (pros, cons, app requirement, hotspot policy, eKYC, activation window, sample pricing). |
| `list_destinations` | List supported countries and regional bundles with live plan counts, provider counts, and lowest USD starting prices (`search`, `limit`). |

## Free Embeddable Blogger Widget & REST API

- **Free Embed Widget:** [https://esimboard.com/embed](https://esimboard.com/embed) (`<iframe>` live price tables for travel blogs)
- **Public JSON Compare API:** `https://esimboard.com/api/compare?country=JP&min_gb=10`
- **OpenAPI 3.1 Spec:** `https://esimboard.com/openapi.json`
- **MCP Manifest:** `https://esimboard.com/.well-known/mcp.json`

## License

MIT — maintained by [eSIMBoard.com](https://esimboard.com) (CleanWhale Group).
