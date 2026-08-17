# Runs the stdio bridge in a container, which is what registries use to start
# the server and introspect it. There is nothing to configure: the wedding30s
# endpoint is anonymous, so the container answers initialize and tools/list on
# first run with no credentials and no browser.
#
# Point it elsewhere with -e WEDDING30S_MCP_URL=...
FROM node:20-alpine

WORKDIR /app

# Sources go in before npm ci: the package's `prepare` script builds on install,
# so tsconfig and src have to be present by then.
COPY package.json package-lock.json tsconfig.json ./
COPY src ./src

RUN npm ci

# Drop the build toolchain; the bridge only needs the SDK at runtime.
RUN npm prune --omit=dev

ENTRYPOINT ["node", "dist/index.js"]
