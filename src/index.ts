#!/usr/bin/env node

import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const MCP_SERVER_URL = process.env.WEDDING30S_MCP_URL ?? 'https://mcp.wedding30s.com/mcp';

/** Everything the user sees goes to stderr; stdout carries the JSON-RPC stream. */
function log(message: string): void {
  process.stderr.write(`${message}\n`);
}

/**
 * Pipes JSON-RPC messages between the local client and the remote server.
 *
 * Messages are forwarded verbatim instead of being re-implemented through a
 * Server/Client pair: whatever tools, prompts or capabilities the remote gains,
 * this keeps working without a release here.
 *
 * There is no authorization step. The wedding30s server is anonymous by design
 * — its only writing tool creates an unpaid draft, and publishing needs a human
 * to complete a checkout — so there are no credentials to obtain or store.
 */
async function proxy(): Promise<void> {
  const upstream = new StreamableHTTPClientTransport(new URL(MCP_SERVER_URL));
  const downstream = new StdioServerTransport();

  let closing = false;
  const shutdown = async (reason?: string): Promise<void> => {
    if (closing) return;
    closing = true;
    if (reason) log(reason);
    await Promise.allSettled([upstream.close(), downstream.close()]);
    process.exit(reason ? 1 : 0);
  };

  upstream.onmessage = message => {
    void downstream.send(message).catch((error: Error) => shutdown(`stdio write failed: ${error.message}`));
  };
  downstream.onmessage = message => {
    void upstream.send(message).catch((error: Error) => shutdown(`upstream send failed: ${error.message}`));
  };

  upstream.onclose = () => void shutdown();
  downstream.onclose = () => void shutdown();
  upstream.onerror = error => log(`upstream error: ${error.message}`);
  downstream.onerror = error => log(`stdio error: ${error.message}`);

  await upstream.start();
  await downstream.start();

  process.on('SIGINT', () => void shutdown());
  process.on('SIGTERM', () => void shutdown());
}

proxy().catch((error: unknown) => {
  log(`wedding30s MCP failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
