#!/usr/bin/env node
'use strict';

/**
 * esimboard-mcp — Zero-dependency stdio bridge to the public eSIMBoard MCP server.
 * Proxies JSON-RPC 2.0 MCP messages from stdin/stdout to https://esimboard.com/api/mcp.
 */

const readline = require('readline');

const ENDPOINT = process.env.ESIMBOARD_MCP_URL || 'https://esimboard.com/api/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

async function forward(line) {
  const trimmed = String(line || '').trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null }) + '\n'
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'esimboard-mcp/1.0.0',
      },
      body: JSON.stringify(parsed),
    });
    if (res.status === 202) return;
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (parsed && Object.prototype.hasOwnProperty.call(parsed, 'id')) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32603, message: `eSIMBoard MCP bridge error: ${err.message}` },
        }) + '\n'
      );
    }
  }
}

rl.on('line', (line) => {
  forward(line);
});
