#!/usr/bin/env node
'use strict';

/**
 * eSIMBoard MCP Bridge (stdio <-> Streamable HTTP JSON-RPC 2.0)
 * Connects local MCP clients (Claude Desktop, Cursor, Windsurf, VS Code) to the
 * public zero-auth eSIMBoard MCP server at https://esimboard.com/api/mcp.
 * Zero external dependencies — requires Node.js 18+.
 */

const readline = require('readline');

const ENDPOINT = process.env.ESIMBOARD_MCP_URL || 'https://esimboard.com/api/mcp';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

async function forward(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let reqObj;
  try {
    reqObj = JSON.parse(trimmed);
  } catch {
    return;
  }
  // JSON-RPC notifications (no id) require no response
  if (reqObj.id === undefined || reqObj.id === null) {
    try {
      await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: trimmed,
      });
    } catch {
      /* ignore notification network error */
    }
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'User-Agent': 'esimboard-mcp-bridge/1.0.0',
      },
      body: trimmed,
    });
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(`${text.trim()}\n`);
    } else {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: '2.0', id: reqObj.id, error: { code: -32603, message: `Empty response (HTTP ${res.status})` } })}\n`
      );
    }
  } catch (err) {
    process.stdout.write(
      `${JSON.stringify({ jsonrpc: '2.0', id: reqObj.id, error: { code: -32603, message: err.message || 'Upstream MCP request failed' } })}\n`
    );
  }
}

let queue = Promise.resolve();
rl.on('line', (line) => {
  queue = queue.then(() => forward(line));
});
