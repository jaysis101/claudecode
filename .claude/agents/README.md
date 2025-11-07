# Claude Code Multi-Agent Coordinator

**Version**: 1.0.0
**Author**: Claude Code Multi-Agent System
**License**: MIT

A powerful, configuration-driven multi-agent coordination system for Claude Code that enables intelligent task delegation to specialized agents.

---

## 🎯 Overview

The Multi-Agent Coordinator extends Claude Code with specialized agents that can handle complex tasks through intelligent delegation and coordination. Instead of Claude doing everything itself, it can now delegate work to expert sub-agents optimized for specific tasks like code review, testing, documentation, and more.

### Key Benefits

- **Specialized Expertise**: Each agent is optimized for specific tasks
- **Parallel Execution**: Run multiple agents concurrently for faster results
- **Extensible**: Easy to add custom agents for your specific needs
- **Configuration-Driven**: No code changes needed, just JSON configs
- **Portable**: Drop into any Claude Code project and start using

---

## 📁 Structure

```
.claude/
└── agents/
    ├── coordinator.config.json           # Main coordinator configuration
    ├── agent-templates/                   # Built-in agent definitions
    │   ├── file-analyzer.json             # Analyzes file structure & dependencies
    │   ├── code-reviewer.json             # Reviews code quality & security
    │   ├── test-generator.json            # Generates tests & coverage analysis
    │   ├── documentation-writer.json      # Creates docs, README, API docs
    │   ├── codebase-researcher.json       # Answers questions about code
    │   └── base-agent.json                # Template for custom agents
    ├── custom-agents/                     # Your custom agent definitions
    │   └── .gitkeep
    ├── protocols/                         # Communication protocols
    │   ├── task-schema.json               # Task structure definition
    │   └── agent-protocol.md              # Protocol documentation
    └── .history/                          # Task execution history
        └── .gitkeep

.claude/commands/                          # Slash commands
├── agent.md                               # /agent command
├── agents-list.md                         # /agents-list command
└── agents-status.md                       # /agents-status command

.claude/hooks/
└── session-start.sh                       # Initialization on session start
```

---

## 🚀 Quick Start

### Installation

1. **Copy the `.claude/agents/` directory** to your project root
2. **Copy the slash commands** to `.claude/commands/`
3. **Copy the session hook** to `.claude/hooks/`
4. **Make the hook executable**:
   ```bash
   chmod +x .claude/hooks/session-start.sh
   ```

### First Use

Start a new Claude Code session. You should see:

```
🤖 Multi-Agent Coordinator v1.0.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Coordinator: Enabled
✓ Built-in Agents: 5
✓ Custom Agents: 0

Available Agents:
  • file-analyzer
  • code-reviewer
  • test-generator
  • documentation-writer
  • codebase-researcher
```

### Basic Usage

```bash
# Review code for issues
/agent review-code src/app.js

# Analyze project structure
/agent analyze-structure backend/

# Generate tests for a file
/agent generate-tests src/utils/validation.js

# Research a question about the codebase
/agent research "how does authentication work?"

# Generate documentation
/agent generate-readme

# List all agents
/agents-list

# Check coordinator status
/agents-status
```

---

## 🤖 Built-in Agents

### 1. File Analyzer (`file-analyzer`)

**Capabilities**:
- Analyze file structure and organization
- Detect dependencies (imports, requires)
- Identify entry points
- Map module relationships
- Detect circular dependencies

**Example Usage**:
```bash
/agent analyze-structure src/
/agent find-dependencies backend/
/agent identify-entry-points
```

**Best For**:
- Understanding new codebases
- Architecture analysis
- Dependency mapping
- Finding code organization patterns

---

### 2. Code Reviewer (`code-reviewer`)

**Capabilities**:
- Review code quality
- Detect security vulnerabilities
- Identify performance issues
- Check best practices
- Suggest improvements

**Example Usage**:
```bash
/agent review-code src/components/Header.jsx
/agent security-audit backend/auth.js
/agent performance-review src/utils/
```

**Best For**:
- Code reviews
- Security audits
- Performance optimization
- Quality assurance

**Checks For**:
- XSS, SQL injection, command injection
- Authentication/authorization issues
- Performance bottlenecks
- Code smells and anti-patterns
- Error handling
- Best practices violations

---

### 3. Test Generator (`test-generator`)

**Capabilities**:
- Generate unit tests
- Generate integration tests
- Analyze test coverage
- Create test fixtures
- Generate mock data

**Example Usage**:
```bash
/agent generate-tests src/utils/validation.js
/agent analyze-coverage backend/
/agent generate-fixtures tests/
```

**Best For**:
- Increasing test coverage
- Creating comprehensive test suites
- Generating edge case tests
- Building test fixtures

**Supports**:
- JavaScript/TypeScript (Jest, Vitest, Mocha)
- Python (pytest, unittest)
- Go (testing, testify)
- Java (JUnit, TestNG)

---

### 4. Documentation Writer (`documentation-writer`)

**Capabilities**:
- Generate README files
- Create API documentation
- Add code comments
- Write user guides
- Document architecture

**Example Usage**:
```bash
/agent generate-readme
/agent generate-api-docs backend/routes/
/agent generate-architecture-docs
/agent add-comments src/utils.js
```

**Best For**:
- Creating project documentation
- Documenting APIs
- Adding code comments
- Writing user guides

**Output Formats**:
- Markdown (README, guides)
- JSDoc/Docstrings (code comments)
- OpenAPI/Swagger (API docs)

---

### 5. Codebase Researcher (`codebase-researcher`)

**Capabilities**:
- Answer questions about code
- Find implementations
- Trace execution flows
- Locate functionality
- Explain code behavior

**Example Usage**:
```bash
/agent research "how does authentication work?"
/agent find-implementation "user login"
/agent trace-execution "src/app.js:startServer"
/agent locate-functionality "password reset"
```

**Best For**:
- Understanding unfamiliar codebases
- Finding specific implementations
- Tracing code execution
- Learning how features work

---

## ⚙️ Configuration

### Coordinator Configuration (`coordinator.config.json`)

```json
{
  "coordinator": {
    "enabled": true,                  // Enable/disable coordinator
    "maxConcurrentAgents": 5,         // Max parallel agents
    "taskTimeout": 300000,            // Timeout in milliseconds
    "retryAttempts": 3                // Retry failed tasks
  },

  "agents": {
    "builtIn": [                      // Built-in agents to enable
      "file-analyzer",
      "code-reviewer",
      "test-generator",
      "documentation-writer",
      "codebase-researcher"
    ],
    "custom": [],                     // Your custom agents
    "disabled": []                    // Disabled agents
  }
}
```

### Agent Template Structure

Each agent is defined in JSON:

```json
{
  "id": "agent-id",
  "name": "Agent Name",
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
    "systemPrompt": "Agent's instructions and persona",
    "taskTemplates": {
      "task-name": {
        "description": "Task description",
        "prompt": "Task instructions with {{variables}}"
      }
    }
  },

  "priority": 1,
  "concurrent": true,
  "output": {
    "format": "markdown"
  }
}
```

---

## 🔧 Creating Custom Agents

### Step-by-Step Guide

1. **Copy the base template**:
   ```bash
   cp .claude/agents/agent-templates/base-agent.json \
      .claude/agents/custom-agents/my-agent.json
   ```

2. **Edit your agent** (`my-agent.json`):
   ```json
   {
     "id": "my-agent",
     "name": "My Custom Agent",
     "description": "Does something specific to my project",

     "capabilities": [
       "my-capability"
     ],

     "prompts": {
       "systemPrompt": "You are a specialized agent for...",
       "taskTemplates": {
         "my-task": {
           "description": "My custom task",
           "prompt": "Do something with {{target}}..."
         }
       }
     }
   }
   ```

3. **Register your agent** in `coordinator.config.json`:
   ```json
   {
     "agents": {
       "custom": ["my-agent"]
     }
   }
   ```

4. **Use your agent**:
   ```bash
   /agent my-task some-target
   ```

### Example: SQL Optimizer Agent

```json
{
  "id": "sql-optimizer",
  "name": "SQL Optimizer Agent",
  "description": "Optimizes SQL queries for performance",

  "capabilities": [
    "optimize-query",
    "analyze-query-plan",
    "suggest-indexes"
  ],

  "tools": {
    "required": ["Read", "Grep"],
    "optional": ["Bash"]
  },

  "prompts": {
    "systemPrompt": "You are a SQL optimization expert. Analyze queries for performance issues, suggest indexes, and recommend optimizations.",

    "taskTemplates": {
      "optimize-query": {
        "description": "Optimize a SQL query for performance",
        "prompt": "Analyze the SQL query in {{file_path}} and:\n1. Identify performance issues\n2. Suggest optimizations\n3. Recommend indexes\n4. Provide optimized query\n\nFocus on query execution time and resource usage."
      }
    }
  },

  "priority": 3,
  "output": {
    "format": "markdown"
  }
}
```

**Usage**:
```bash
/agent optimize-query database/queries/slow-query.sql
```

---

## 🔄 How It Works

### Execution Flow

```
1. User: /agent review-code src/app.js
         ↓
2. Coordinator: Identifies task type (review-code)
         ↓
3. Coordinator: Selects agent (code-reviewer)
         ↓
4. Coordinator: Reads agent template
         ↓
5. Coordinator: Prepares task prompt
         ↓
6. Coordinator: Delegates to Claude's Task tool
         ↓
7. Agent: Executes using Claude Code tools
         ↓
8. Agent: Returns results
         ↓
9. Coordinator: Formats and presents to user
```

### Parallel Execution

Multiple independent agents can run in parallel:

```bash
/agent analyze-and-document backend/
```

Runs:
- `file-analyzer`: Analyzes structure
- `code-reviewer`: Reviews code
- `documentation-writer`: Generates docs

All at the same time for faster results.

### Sequential Execution

When one agent depends on another:

```
1. file-analyzer → analyzes dependencies
         ↓
2. documentation-writer → uses analysis to create docs
```

---

## 📊 Task Delegation

### How Claude Delegates to Agents

When you run `/agent review-code src/app.js`, Claude:

1. **Reads** `code-reviewer.json` agent template
2. **Extracts** the `systemPrompt` and `review-file` task template
3. **Substitutes** `{{file_path}}` with `src/app.js`
4. **Calls** the Task tool with the complete prompt
5. **Returns** formatted results to you

### Variable Substitution

Task prompts support variables:

- `{{file_path}}` → File path
- `{{directory}}` → Directory path
- `{{target}}` → Generic target
- `{{question}}` → Research question
- `{{feature}}` → Feature name
- `{{language}}` → Programming language
- `{{framework}}` → Framework name

Example:
```json
"prompt": "Analyze {{file_path}} for {{focus}} issues"
```

Becomes:
```
Analyze src/app.js for security issues
```

---

## 🎨 Use Cases

### 1. Onboarding to New Codebase

```bash
/agent analyze-structure .
/agent research "what does this project do?"
/agent identify-entry-points
/agent generate-architecture-docs
```

**Result**: Complete understanding of project structure, architecture, and entry points.

---

### 2. Code Review Workflow

```bash
/agent review-code src/new-feature.js
/agent security-audit src/new-feature.js
/agent generate-tests src/new-feature.js
```

**Result**: Security issues identified, code quality reviewed, tests generated.

---

### 3. Documentation Sprint

```bash
/agent generate-readme
/agent generate-api-docs backend/routes/
/agent add-comments src/utils/
/agent generate-user-guide
```

**Result**: Comprehensive documentation for project, API, code, and users.

---

### 4. Test Coverage Improvement

```bash
/agent analyze-coverage .
/agent generate-tests src/untested-module.js
/agent generate-fixtures tests/
```

**Result**: Coverage analysis + new tests + test fixtures.

---

### 5. Debugging Investigation

```bash
/agent research "where is error handling implemented?"
/agent trace-execution "src/api/handler.js:processRequest"
/agent find-implementation "error logging"
```

**Result**: Understanding of error handling flow and implementation.

---

## 📈 Advanced Features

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

### Agent Priorities

Lower priority number = higher priority:

```json
{
  "priority": 1  // Runs first
}
```

### Task History

Execution history stored in `.claude/agents/.history/` (if enabled):

```json
{
  "taskId": "task-123",
  "agent": "code-reviewer",
  "status": "completed",
  "duration": 15000,
  "result": "..."
}
```

---

## 🐛 Troubleshooting

### Agent Not Found

**Problem**: "Agent 'xyz' not found"

**Solution**:
1. Check agent exists in `agent-templates/` or `custom-agents/`
2. Verify agent is listed in `coordinator.config.json`
3. Ensure agent is not in `disabled` list

### Task Timeout

**Problem**: Task exceeds timeout

**Solution**:
1. Increase timeout in `coordinator.config.json`:
   ```json
   "taskTimeout": 600000  // 10 minutes
   ```
2. Narrow the scope of your request
3. Split into smaller tasks

### Tool Unavailable

**Problem**: "Required tool 'X' not available"

**Solution**:
1. Check tool is available in Claude Code
2. Update agent to use alternative tool
3. Mark tool as optional instead of required

---

## 🔐 Security Considerations

- Agents use Claude Code's built-in tools (Read, Write, Edit, Grep, Glob, Bash)
- Same security boundaries as Claude Code
- Code reviewer agent checks for common vulnerabilities
- Never expose sensitive data in agent configurations
- Review agent outputs before applying changes

---

## 🚀 Performance Tips

1. **Use Parallel Execution**: Run independent agents simultaneously
2. **Scope Appropriately**: Target specific files instead of entire projects
3. **Choose Right Agent**: Use specialized agents for better results
4. **Cache Results**: Reuse agent outputs instead of re-running
5. **Optimize Prompts**: Clear, specific task prompts get faster results

---

## 🤝 Contributing

### Adding New Built-in Agents

1. Create agent JSON in `agent-templates/`
2. Follow the base-agent.json structure
3. Test thoroughly
4. Document capabilities and usage

### Improving Existing Agents

1. Edit agent JSON file
2. Update prompts or configuration
3. Test changes
4. Update documentation

---

## 📝 Best Practices

1. **Clear Task Descriptions**: Be specific about what you want
2. **Appropriate Agent Selection**: Choose the right agent for the task
3. **Review Agent Outputs**: Verify before applying changes
4. **Iterative Refinement**: Run agents multiple times with refined prompts
5. **Combine Agents**: Use multiple agents for comprehensive analysis

---

## 🗺️ Roadmap

### Planned Features

- [ ] Agent chaining (output of one agent → input to another)
- [ ] Task templates (save common multi-agent workflows)
- [ ] Interactive agent sessions
- [ ] Real-time progress updates
- [ ] Agent performance metrics
- [ ] Web UI for agent management
- [ ] Agent marketplace (share custom agents)

---

## 📖 Additional Resources

- **Protocol Documentation**: `protocols/agent-protocol.md`
- **Task Schema**: `protocols/task-schema.json`
- **Base Template**: `agent-templates/base-agent.json`
- **Examples**: See built-in agents for examples

---

## 📜 License

MIT License - Feel free to use, modify, and distribute.

---

## 🙏 Acknowledgments

Built for the Claude Code community to enable powerful, intelligent task delegation and multi-agent coordination.

---

## 📞 Support

For issues, questions, or feature requests:
1. Check this README and protocol documentation
2. Review existing agent templates for examples
3. Test with `/agents-status` to verify configuration
4. Create custom agents following the base template

---

**Version**: 1.0.0
**Last Updated**: 2025-11-07
**Compatibility**: Claude Code 1.0+
