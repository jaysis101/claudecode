# Quick Start Guide

Get the Multi-Agent Coordinator running in 5 minutes.

## Installation

### Option 1: Copy Files

If you already have the `.claude/agents/` directory structure:

```bash
# Just ensure you're in your project root
# The files are already in place!
```

### Option 2: From Scratch

```bash
# Create directory structure
mkdir -p .claude/agents/{agent-templates,custom-agents,protocols,.history}
mkdir -p .claude/commands
mkdir -p .claude/hooks

# Copy all files from the multi-agent-coordinator package
# (coordinator.config.json, agent templates, commands, etc.)
```

### Make Hook Executable

```bash
chmod +x .claude/hooks/session-start.sh
```

## Verify Installation

Start a new Claude Code session. You should see:

```
🤖 Multi-Agent Coordinator v1.0.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Coordinator: Enabled
✓ Built-in Agents: 5
✓ Custom Agents: 0
```

If you don't see this, run:
```bash
.claude/hooks/session-start.sh
```

## Your First Agent Task

### Example 1: Code Review

```bash
/agent review-code src/app.js
```

**What happens**:
1. Coordinator reads `code-reviewer.json`
2. Delegates task to code review agent
3. Agent analyzes your code for:
   - Security vulnerabilities
   - Code quality issues
   - Performance problems
   - Best practice violations
4. Returns formatted report with findings

### Example 2: Analyze Project

```bash
/agent analyze-structure .
```

**What happens**:
1. File analyzer agent examines your project
2. Maps directory structure
3. Identifies entry points
4. Detects dependencies
5. Returns architecture overview

### Example 3: Generate Tests

```bash
/agent generate-tests src/utils/validation.js
```

**What happens**:
1. Test generator reads your code
2. Identifies functions to test
3. Creates comprehensive unit tests
4. Includes edge cases and mocks
5. Returns complete test file

## Available Commands

```bash
/agent <task> <target>       # Execute agent task
/agents-list                 # List all agents
/agents-status               # Show system status
```

## Quick Reference

| Task | Command | Output |
|------|---------|--------|
| Code review | `/agent review-code src/app.js` | Security, quality, performance issues |
| Analyze structure | `/agent analyze-structure backend/` | Architecture overview, dependencies |
| Generate tests | `/agent generate-tests src/utils.js` | Unit tests with edge cases |
| Create README | `/agent generate-readme` | Complete README.md file |
| Research code | `/agent research "how does auth work?"` | Explanation with code references |
| Security audit | `/agent security-audit src/` | Vulnerability report |
| Generate API docs | `/agent generate-api-docs backend/routes/` | API documentation |

## Next Steps

1. **Explore agents**: Run `/agents-list` to see all capabilities
2. **Read docs**: Check `README.md` for detailed documentation
3. **Create custom agent**: Copy `base-agent.json` and customize
4. **Run multi-agent tasks**: Combine agents for complex workflows

## Need Help?

- **Full documentation**: See `README.md`
- **Protocol details**: See `protocols/agent-protocol.md`
- **Agent examples**: Check `agent-templates/` directory
- **Status check**: Run `/agents-status`

## Troubleshooting

**"Agent not found"**
- Check `coordinator.config.json` has the agent listed
- Verify JSON file exists in `agent-templates/`

**"Task timeout"**
- Increase timeout in `coordinator.config.json`
- Narrow scope of your request

**"No output"**
- Check Claude Code session is active
- Verify agent templates are valid JSON
- Run `/agents-status` to check system

---

You're ready! Start with `/agent review-code <your-file>` and explore from there.
