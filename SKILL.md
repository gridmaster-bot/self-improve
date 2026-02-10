---
name: self-improve
description: Turn your AI agent into a learning system. Auto-capture corrections, track lessons, run weekly self-reviews, and compound improvements over time. Works with Claude Code, OpenClaw, Codex, and other coding agents.
---

# Self-Improve

**Memory is recall. This is growth.**

Most AI agents forget corrections and repeat the same mistakes. Self-improve adds a feedback loop that compounds — your agent gets measurably better over time.

## What It Does

1. **Correction Capture** — When you correct the agent, it logs the mistake and extracts a reusable rule
2. **Lessons Tracking** — Living document of patterns, rules, and things that work/don't
3. **Weekly Self-Review** — Automated reflection: what's working, what's not, how to improve
4. **Feedback Signals** — Recognizes soft signals ("good", "no", corrections) and adapts

## Quick Setup

### 1. Initialize

```bash
# Create the lessons file
cp skills/self-improve/templates/lessons.md tasks/lessons.md

# Add self-improvement protocol to your AGENTS.md (or CLAUDE.md)
cat skills/self-improve/templates/agents-protocol.md >> AGENTS.md
```

### 2. Set Up Weekly Review (OpenClaw)

```bash
# Run the setup script
node skills/self-improve/scripts/setup-cron.js
```

Or manually add a cron job for Sundays at 10am.

### 3. (Optional) Pair with persistent-memory

Self-improve works best with a memory system. Recommended:
```bash
npx skills add ropl-btc/agent-skills --skill persistent-memory
```

Then corrections also get logged to the memory DB for auto-recall.

## How It Works

### Correction Capture (Immediate)

When the user corrects you:

1. **Acknowledge** briefly (don't over-apologize)
2. **Log** to `tasks/lessons.md`:
   ```markdown
   | 2026-02-10 | Assumed X existed | Verify before using | User correction |
   ```
3. **Log** to persistent-memory (if installed):
   ```bash
   pmem add "CORRECTION: [wrong] → [right]" --tags "lesson,correction"
   ```
4. **Don't repeat** the mistake

### Feedback Signals

Watch for soft signals in user messages:

| Signal | Meaning | Action |
|--------|---------|--------|
| "good" / "nice" / "perfect" | Positive reinforcement | Note what worked |
| "no" / "wrong" / "not that" | Negative signal | Log and adapt |
| Repeated questions | Not retaining | Something needs fixing |
| User does it themselves | You were too slow/wrong | Reflect on why |

### Weekly Self-Review

Every Sunday (or your preferred cadence):

1. **Review** `tasks/lessons.md` — any patterns emerging?
2. **Check** memory stats — what's being recalled often?
3. **Prune** outdated lessons that no longer apply
4. **Update** AGENTS.md if systemic changes needed
5. **Log** insights to daily memory file

### The Compound Effect

Week 1: You make mistakes, log them
Week 2: You avoid those mistakes, make new ones
Week 4: Pattern recognition kicks in
Week 8: Anticipating needs before they're stated
Week 12: Measurably different agent

## File Structure

```
your-workspace/
├── tasks/
│   └── lessons.md          # Living document of learnings
├── AGENTS.md               # With self-improvement protocol added
└── memory/
    └── YYYY-MM-DD.md       # Daily logs include reflections
```

## The Protocol (Add to AGENTS.md)

```markdown
## Self-Improvement Protocol

### Correction Capture (Immediate)
When the user corrects you:
1. Acknowledge briefly
2. Log to tasks/lessons.md with date, mistake, fix, source
3. Log to persistent-memory if available
4. Don't repeat the mistake

### Feedback Signals
- ✅ "good" / "nice" / "perfect" → reinforce approach
- ❌ "no" / "wrong" / corrections → log and adapt
- 🔄 Repeated questions → you're not retaining something

### Weekly Self-Review
1. Review tasks/lessons.md for patterns
2. Check what's working vs what's failing
3. Prune outdated rules
4. Update protocols if needed

### The Goal
Be measurably better in 30 days:
- Fewer repeated mistakes
- Better anticipation of needs
- Smarter workflows
- More proactive value
```

## Lessons.md Structure

```markdown
# Lessons Learned

## Corrections Log
| Date | What I Did Wrong | What To Do Instead | Source |
|------|------------------|-------------------|--------|

## Rules (Extracted from Corrections)
### Category
- Rule 1
- Rule 2

## Patterns to Watch
### Things That Work Well
- Pattern 1

### Things That Fail
- Anti-pattern 1

## Open Questions
- Question needing more data
```

## Integration with Persistent-Memory

If you have persistent-memory installed, self-improve enhances it:

```bash
# Log corrections to both systems
pmem add "CORRECTION: assumed file existed → always verify first" --tags "lesson,correction"
```

The memory system handles recall. Self-improve handles growth.

## FAQ

**Q: Do I need persistent-memory?**
A: No, but it helps. Self-improve works standalone with just lessons.md.

**Q: How often should I review?**
A: Weekly is good. Daily is overkill. Monthly is too slow for feedback loops.

**Q: What if I don't get corrected much?**
A: Great! Still do weekly reviews. Note what's working. Optimize the good stuff.

**Q: Can I customize the review schedule?**
A: Yes, edit the cron or do it manually when it fits your workflow.

---

## Philosophy

> "The best agents aren't the smartest on day one. They're the ones that learn the fastest."

This skill is about compounding. Small improvements, consistently applied, lead to dramatically better agents over time.

The goal isn't perfection. It's trajectory.

---

*Built by @gridmaster_dev • Works with OpenClaw, Claude Code, Codex, and other coding agents*
