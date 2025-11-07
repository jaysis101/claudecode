Show the current status of the multi-agent coordinator system, including active tasks, completed tasks, and agent health.

## Instructions

Display the current state of the multi-agent coordinator system:

### 1. System Status
- Coordinator: Enabled/Disabled
- Active agents: (count)
- Task queue: (size)
- Last activity: (timestamp if available)

### 2. Current Tasks

If there are active tasks being processed by agents (tracked in conversation), show:
- Task ID
- Task type
- Assigned agent(s)
- Status (queued/in-progress/completed)
- Progress percentage
- Started at

### 3. Completed Tasks

Recent completed tasks in this session:
- Task type
- Agent used
- Duration
- Result summary
- Completed at

### 4. Agent Health

For each agent:
- Agent name
- Status: Idle / Active / Disabled
- Last used: (timestamp)
- Success rate: (if trackable)

### 5. Configuration

Current coordinator settings:
- Max concurrent agents
- Task timeout
- Retry attempts
- Parallel execution: enabled/disabled

## Display Format

```markdown
# Multi-Agent Coordinator - System Status

**Last Updated**: [timestamp]

---

## System Overview

- **Coordinator**: ✓ Enabled
- **Active Agents**: 5/5
- **Task Queue**: 0 pending
- **Last Activity**: 2 minutes ago

---

## Current Tasks

### Task: review-code-src-app-js
- **Type**: Code Review
- **Agent**: code-reviewer
- **Status**: In Progress (45%)
- **Started**: 30 seconds ago
- **ETA**: 1 minute

---

## Recent Completed Tasks

| Task | Agent | Duration | Completed |
|------|-------|----------|-----------|
| analyze-structure-backend | file-analyzer | 15s | 2m ago |
| generate-readme | documentation-writer | 45s | 5m ago |

---

## Agent Health

| Agent | Status | Last Used | Tasks Completed |
|-------|--------|-----------|-----------------|
| file-analyzer | ✓ Idle | 2m ago | 3 |
| code-reviewer | 🔄 Active | 30s ago | 1 |
| test-generator | ✓ Idle | Never | 0 |
| documentation-writer | ✓ Idle | 5m ago | 2 |
| codebase-researcher | ✓ Idle | 10m ago | 1 |

---

## Configuration

- **Max Concurrent Agents**: 5
- **Task Timeout**: 300s
- **Retry Attempts**: 3
- **Parallel Execution**: ✓ Enabled
- **History Persistence**: ✓ Enabled
```

## Notes

Since task tracking is ephemeral (within the conversation), this command shows:
1. What tasks you're currently processing (if any)
2. What tasks were completed in this session
3. General agent availability

If no tasks have been run yet, display:
```
No tasks have been executed in this session yet.
Use `/agent <task>` to start using the multi-agent coordinator.
```

Now execute: Check the current state and display the status.
