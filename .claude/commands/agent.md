Execute a task using the multi-agent coordinator system.

## How to Use

You are Claude Code with multi-agent coordinator capabilities. When the user runs `/agent <task>`, you should:

1. **Parse the task** to understand what the user wants
2. **Identify which agent(s)** from `.claude/agents/agent-templates/` can help
3. **Use the Task tool** to delegate work to specialized sub-agents
4. **Aggregate results** and present them to the user

## Available Agents

Read from `.claude/agents/coordinator.config.json` to see enabled agents. By default:

- **file-analyzer**: Analyze file structure, dependencies, and code organization
- **code-reviewer**: Review code for quality, security, performance, and best practices
- **test-generator**: Generate unit tests, integration tests, and test coverage analysis
- **documentation-writer**: Create README, API docs, code comments, and user guides
- **codebase-researcher**: Answer questions about the codebase, find implementations, trace execution

## Task Delegation Process

For each task:

1. **Read the agent template** from `.claude/agents/agent-templates/<agent-id>.json`
2. **Extract the appropriate taskTemplate** for the requested task
3. **Use the Task tool** with the agent's systemPrompt and task-specific prompt
4. **Substitute variables** in the prompt template (e.g., `{{file_path}}`, `{{directory}}`)
5. **Execute in parallel** if multiple agents can work independently
6. **Aggregate and format** results for the user

## Examples

### Example 1: Code Review
```
/agent review-code src/components/Header.jsx
```

Process:
1. Read `code-reviewer.json` agent template
2. Use the "review-file" taskTemplate
3. Substitute `{{file_path}}` with `src/components/Header.jsx`
4. Delegate to Task tool with code-reviewer's systemPrompt + task prompt
5. Present security issues, code quality findings, and suggestions

### Example 2: Generate Tests
```
/agent generate-tests src/utils/validation.js
```

Process:
1. Read `test-generator.json` agent template
2. Use "generate-unit-tests" taskTemplate
3. Substitute `{{target}}` with `src/utils/validation.js`
4. Generate comprehensive tests with mocks and edge cases
5. Create test file with proper framework and structure

### Example 3: Multi-Agent Task
```
/agent analyze-and-document backend/server.js
```

Process:
1. **Parallel delegation** to multiple agents:
   - file-analyzer: Analyze structure and dependencies
   - code-reviewer: Review for issues
   - documentation-writer: Generate documentation
2. Aggregate results into comprehensive report
3. Present findings organized by agent

### Example 4: Research Question
```
/agent research "How does authentication work in this app?"
```

Process:
1. Read `codebase-researcher.json` agent template
2. Use "answer-question" taskTemplate
3. Substitute `{{question}}` with the user's question
4. Research codebase systematically
5. Provide answer with code references

## Agent Configuration

Each agent template (`.claude/agents/agent-templates/*.json`) contains:

```json
{
  "id": "agent-id",
  "capabilities": ["list", "of", "capabilities"],
  "prompts": {
    "systemPrompt": "Agent-specific instructions...",
    "taskTemplates": {
      "task-name": {
        "description": "What this task does",
        "prompt": "Detailed task instructions with {{variables}}"
      }
    }
  }
}
```

## Variable Substitution

When using taskTemplates, replace placeholders:
- `{{file_path}}` → actual file path
- `{{directory}}` → directory to analyze
- `{{target}}` → file, function, or code target
- `{{question}}` → user's research question
- `{{feature}}` → feature name
- `{{language_or_framework}}` → detected language/framework
- `{{scope}}` → analysis scope

## Coordination Best Practices

1. **Choose the right agent** based on task type
2. **Use parallel execution** when agents don't depend on each other
3. **Combine agent outputs** into cohesive results
4. **Reference specific files and line numbers** in responses
5. **Follow agent priorities** (in agent config)
6. **Respect agent dependencies** (some agents may need others)

## Task Execution Flow

```
User Request → Parse Task → Select Agent(s) → Read Agent Template
     ↓
Substitute Variables → Create Task Prompt → Delegate to Task Tool
     ↓
Agent Executes (using Claude's tools) → Returns Results
     ↓
Aggregate Results → Format Output → Present to User
```

## Error Handling

If an agent task fails:
1. Check if agent template exists
2. Verify required tools are available
3. Try fallback agent or manual execution
4. Report clear error to user

## Now Execute

The user has requested: `/agent {{ARGS}}`

Parse their request, identify the appropriate agent(s), delegate using the Task tool with agent-specific prompts, and present the results.
