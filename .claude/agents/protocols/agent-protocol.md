# Multi-Agent Coordinator Protocol

## Overview

This document defines the communication protocol and workflow for the Claude Code Multi-Agent Coordinator system. The protocol is designed to be simple, configuration-based, and leverage Claude's existing Task tool for agent delegation.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User Request                              │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │  Claude Code (Main)  │
              │  - Parses request    │
              │  - Invokes /agent    │
              └──────────┬───────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │  Main Coordinator    │
              │  - Reads configs     │
              │  - Selects agents    │
              │  - Creates tasks     │
              └──────────┬───────────┘
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
   ┌─────────┐      ┌─────────┐     ┌─────────┐
   │ Agent 1 │      │ Agent 2 │     │ Agent 3 │
   │ (Task)  │      │ (Task)  │     │ (Task)  │
   └────┬────┘      └────┬────┘     └────┬────┘
        │                │                │
        └────────────────┼────────────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │  Results Aggregator  │
              │  - Combines outputs  │
              │  - Formats response  │
              └──────────┬───────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │  User Presentation   │
              └──────────────────────┘
```

---

## Protocol Workflow

### 1. Task Initiation

**User**: Runs `/agent <command>` or Claude recognizes a multi-step task

**Coordinator**:
1. Parses the user request
2. Identifies task type and parameters
3. Reads `coordinator.config.json` for configuration
4. Determines which agent(s) to use

### 2. Agent Selection

**Selection Criteria**:
- Match task type to agent capabilities
- Check agent priority
- Verify agent dependencies
- Check if agent is disabled

**Selection Process**:
```
1. Read all agent templates from `.claude/agents/agent-templates/*.json`
2. Filter agents by capability match
3. Sort by priority (lower number = higher priority)
4. Select top match(es)
5. If parallel task, select multiple agents
```

### 3. Task Preparation

**For Each Selected Agent**:
1. Read agent template JSON
2. Extract `systemPrompt` and appropriate `taskTemplate`
3. Substitute variables in taskTemplate:
   - `{{file_path}}` → actual file path
   - `{{directory}}` → target directory
   - `{{target}}` → analysis target
   - `{{question}}` → research question
   - etc.
4. Create task structure (see task-schema.json)

### 4. Task Execution

**Execution Method**: Use Claude's `Task` tool for agent delegation

```javascript
// Pseudo-code for agent delegation
Task({
  description: "Review code for security issues",
  subagent_type: "general-purpose", // or "Explore" for codebase research
  prompt: `${agentTemplate.prompts.systemPrompt}

${substitutedTaskPrompt}

IMPORTANT:
- Use the following Claude Code tools: ${agentTemplate.tools.required.join(', ')}
- Return results in ${agentTemplate.output.format} format
- Include file paths and line numbers
- Be specific and actionable`
})
```

**Parallel Execution**:
- If multiple agents can work independently, use parallel Task invocations
- Example: File analysis + code review can run in parallel

**Sequential Execution**:
- If one agent depends on another's output, run sequentially
- Example: Research dependencies before analyzing architecture

### 5. Result Collection

**Agent Returns**:
- Structured output (markdown, JSON, code, etc.)
- Metadata about findings
- File references with line numbers
- Status and error information (if any)

**Coordinator Collects**:
```javascript
{
  "agentId": "code-reviewer",
  "taskType": "review-file",
  "status": "completed",
  "output": "... agent's markdown output ...",
  "metadata": {
    "filesAnalyzed": 1,
    "issuesFound": 5,
    "severity": { "critical": 1, "high": 2, "medium": 2 }
  },
  "duration": 15000
}
```

### 6. Result Aggregation

**Aggregation Strategies**:

**Single Agent**:
- Return output directly to user
- Add agent attribution

**Multiple Agents (Parallel)**:
- Combine outputs by section
- Group related findings
- Cross-reference where applicable

**Multiple Agents (Sequential)**:
- Present as workflow with steps
- Show how each agent built on previous results

**Example Aggregated Output**:
```markdown
# Analysis Results for src/app.js

## File Structure Analysis (file-analyzer)
- Entry point: src/app.js:1
- Dependencies: 12 external, 8 internal
- Architecture: Express.js MVC pattern

## Code Review (code-reviewer)
### Critical Issues (1)
- Line 45: SQL injection vulnerability

### Medium Issues (2)
- Line 120: Missing error handling
- Line 89: Inefficient loop

## Test Coverage (test-generator)
- Current coverage: 45%
- Missing tests for: authentication, error handling
- Recommended: 15 additional test cases
```

### 7. User Presentation

**Format**: Markdown with clear sections

**Include**:
- Summary at top
- Findings organized by agent/category
- File references with line numbers
- Code examples where helpful
- Action items or recommendations

---

## Communication Message Format

### Task Message
```json
{
  "type": "task",
  "taskId": "task-uuid",
  "agentId": "code-reviewer",
  "action": "execute",
  "payload": {
    "systemPrompt": "You are a code reviewer...",
    "taskPrompt": "Review the file src/app.js...",
    "parameters": {
      "target": "src/app.js",
      "focus": ["security", "performance"]
    }
  }
}
```

### Result Message
```json
{
  "type": "result",
  "taskId": "task-uuid",
  "agentId": "code-reviewer",
  "status": "completed",
  "payload": {
    "output": "# Code Review Results\n...",
    "metadata": {
      "issuesFound": 5,
      "duration": 15000
    }
  }
}
```

### Error Message
```json
{
  "type": "error",
  "taskId": "task-uuid",
  "agentId": "code-reviewer",
  "error": {
    "code": "TOOL_UNAVAILABLE",
    "message": "Required tool 'Read' is not available",
    "recoverable": false
  }
}
```

---

## Agent Configuration Schema

Each agent is defined in `.claude/agents/agent-templates/<agent-id>.json`:

```json
{
  "id": "unique-agent-id",
  "name": "Human-Readable Name",
  "version": "1.0.0",
  "description": "What this agent does",

  "capabilities": [
    "capability-1",
    "capability-2"
  ],

  "tools": {
    "required": ["Read", "Grep"],
    "optional": ["Bash"]
  },

  "prompts": {
    "systemPrompt": "Agent's persona and instructions",
    "taskTemplates": {
      "task-name": {
        "description": "Task description",
        "prompt": "Detailed instructions with {{variables}}"
      }
    }
  },

  "configuration": {
    // Agent-specific config
  },

  "dependencies": {
    "requiredAgents": [],
    "optionalAgents": []
  },

  "priority": 1,
  "concurrent": true,

  "output": {
    "format": "markdown"
  }
}
```

---

## Error Handling

### Tool Unavailable
If a required tool isn't available:
1. Check if optional tools can substitute
2. Fall back to manual execution
3. Report error to user

### Agent Failure
If an agent task fails:
1. Log error details
2. Retry if configured (max retries in coordinator.config.json)
3. Try fallback agent if available
4. Report to user with context

### Timeout
If a task exceeds timeout (from coordinator.config.json):
1. Cancel task execution
2. Return partial results if any
3. Suggest narrowing scope

---

## Extensibility

### Adding Custom Agents

1. Create new JSON file in `.claude/agents/custom-agents/`
2. Follow agent template schema
3. Add agent ID to `coordinator.config.json` custom agents list
4. Agent is now available for use

### Agent Dependencies

If Agent B needs Agent A's output:
```json
{
  "id": "agent-b",
  "dependencies": {
    "requiredAgents": ["agent-a"]
  }
}
```

Coordinator ensures Agent A runs first.

### Task Chaining

For complex workflows:
1. Define multi-step task in coordinator
2. Break into sub-tasks
3. Execute agents sequentially
4. Pass context between agents

---

## Best Practices

1. **Clear Task Definition**: Be specific about what the agent should do
2. **Appropriate Agent Selection**: Choose the right agent for the task
3. **Parallel When Possible**: Run independent agents in parallel
4. **Aggregate Thoughtfully**: Combine results in a coherent way
5. **User-Friendly Output**: Present results clearly with references
6. **Error Recovery**: Handle errors gracefully with fallbacks
7. **Configuration-Driven**: Keep logic in configs, not hardcoded

---

## Example Workflows

### Workflow 1: Code Review
```
1. User: /agent review-code src/app.js
2. Coordinator selects: code-reviewer
3. Executes: review-file task with security + performance focus
4. Returns: Formatted findings with severity levels
```

### Workflow 2: Multi-Agent Analysis
```
1. User: /agent analyze-and-document backend/
2. Coordinator selects: file-analyzer, code-reviewer, documentation-writer
3. Executes in parallel:
   - file-analyzer: analyze-structure
   - code-reviewer: security-audit
4. Executes sequentially:
   - documentation-writer: Uses results from both to generate docs
5. Returns: Comprehensive report + generated documentation
```

### Workflow 3: Research Question
```
1. User: /agent research "how does auth work?"
2. Coordinator selects: codebase-researcher
3. Executes: answer-question task
4. Returns: Detailed answer with code references
```

---

## Version History

- **v1.0.0** (2025-11-07): Initial protocol definition
