import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // Next writes AGENTS.md into the app folder by default.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
