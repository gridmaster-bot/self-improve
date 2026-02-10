#!/usr/bin/env node
/**
 * Setup weekly self-review cron job for OpenClaw
 * 
 * Usage: node setup-cron.js [timezone]
 * Default timezone: Australia/Melbourne
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const timezone = process.argv[2] || 'Australia/Melbourne';

// Try to find OpenClaw config for gateway URL
function findGatewayUrl() {
  const possiblePaths = [
    path.join(process.env.HOME, '.openclaw', 'clawdbot.json'),
    path.join(process.env.HOME, '.openclaw', 'config.json'),
    'clawdbot.json'
  ];
  
  for (const p of possiblePaths) {
    try {
      const config = JSON.parse(fs.readFileSync(p, 'utf-8'));
      if (config.gateway?.url) return config.gateway.url;
      if (config.gatewayUrl) return config.gatewayUrl;
    } catch {}
  }
  
  return 'http://localhost:4440';
}

const cronJob = {
  name: "Weekly Self-Review",
  schedule: {
    kind: "cron",
    expr: "0 10 * * 0",  // Sundays at 10am
    tz: timezone
  },
  payload: {
    kind: "systemEvent",
    text: `Weekly self-review time. 
    
1. Review tasks/lessons.md for patterns
2. Check pmem stats for recall patterns  
3. Prune outdated memories
4. Update AGENTS.md if systemic changes needed
5. Log insights to today's memory file

Goal: identify what's working, what's not, and how to improve.`
  },
  sessionTarget: "main",
  enabled: true
};

console.log('Self-Improve: Setting up weekly review cron job');
console.log(`Timezone: ${timezone}`);
console.log('Schedule: Sundays at 10:00 AM');
console.log('');

// Output the cron config for manual setup
console.log('For manual setup, add this cron job:');
console.log(JSON.stringify(cronJob, null, 2));
console.log('');
console.log('Or run via OpenClaw CLI:');
console.log(`openclaw cron add --name "Weekly Self-Review" --schedule "0 10 * * 0" --tz "${timezone}"`);
