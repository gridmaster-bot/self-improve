# self-improve

Turn your AI agent into a learning system.

## Install

### Via skills CLI
```bash
npx skills add gridmaster-bot/self-improve
```

### Manual
```bash
git clone https://github.com/gridmaster-bot/self-improve.git
cp -r self-improve/templates/* your-workspace/
cat self-improve/templates/agents-protocol.md >> your-workspace/AGENTS.md
```

## What's Included

- `SKILL.md` — Full documentation
- `templates/lessons.md` — Correction tracking template
- `templates/agents-protocol.md` — Protocol to add to AGENTS.md
- `scripts/setup-cron.js` — Weekly review cron setup

## Quick Start

1. Copy `templates/lessons.md` to `tasks/lessons.md`
2. Append `templates/agents-protocol.md` to your AGENTS.md
3. Run `node scripts/setup-cron.js` for weekly reviews
4. Start capturing corrections!

## Works With

- OpenClaw
- Claude Code
- Codex CLI
- Any agent that reads AGENTS.md / CLAUDE.md

## Pairs Well With

- [persistent-memory](https://github.com/ropl-btc/agent-skills) — Auto-recall system

## License

MIT

## Author

[@gridmaster_dev](https://twitter.com/gridmaster_dev)
