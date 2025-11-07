List all available agents and their capabilities.

## Instructions

Read the coordinator configuration from `.claude/agents/coordinator.config.json` and all agent templates from `.claude/agents/agent-templates/*.json`, then display:

### 1. Configuration Status
- Coordinator enabled: Yes/No
- Max concurrent agents: (number)
- Active agents: (count)

### 2. Built-in Agents

For each built-in agent, show:
- **Agent ID** and name
- **Description** (one-line summary)
- **Capabilities** (list of what it can do)
- **Status** (enabled/disabled)
- **Priority** level

### 3. Custom Agents

List any custom agents from `.claude/agents/custom-agents/` with same details.

### 4. Usage Examples

For each agent, provide a quick usage example:
```
/agent <capability> <target>
```

## Display Format

```markdown
# Multi-Agent Coordinator - Available Agents

## Configuration
- Status: Enabled
- Max Concurrent Agents: 5
- Total Agents: 5 built-in, 0 custom

---

## Built-in Agents

### 1. File Analyzer Agent (`file-analyzer`)
**Description**: Analyzes file structure, dependencies, and code organization

**Capabilities**:
- analyze-file-structure
- detect-dependencies
- find-imports-exports
- identify-entry-points
- map-module-relationships
- detect-circular-dependencies

**Usage Examples**:
- `/agent analyze-structure src/`
- `/agent find-dependencies backend/`
- `/agent find-entry-points`

**Status**: ✓ Enabled | Priority: 1

---

### 2. Code Reviewer Agent (`code-reviewer`)
[... continue for all agents ...]

---

## Quick Reference

| Agent | Best For | Example Command |
|-------|----------|----------------|
| file-analyzer | Understanding project structure | `/agent analyze-structure .` |
| code-reviewer | Finding bugs and security issues | `/agent review-code src/app.js` |
| test-generator | Creating tests | `/agent generate-tests src/utils.js` |
| documentation-writer | Writing docs | `/agent generate-readme` |
| codebase-researcher | Answering questions | `/agent research "how does auth work?"` |

---

## Custom Agents

To add custom agents, create JSON files in `.claude/agents/custom-agents/` following the agent template schema.
```

Now execute: Read the configuration and agent templates, and display the formatted list.
