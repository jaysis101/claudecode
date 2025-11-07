# Multi-Agent Coordinator - File Manifest

Complete list of all files in the multi-agent coordinator system.

## Version
**Version**: 1.0.0
**Created**: 2025-11-07
**Format**: Configuration-driven, portable

---

## Core Configuration

### `.claude/agents/coordinator.config.json`
Main coordinator configuration file.
- Enables/disables coordinator
- Configures max concurrent agents
- Lists built-in and custom agents
- Sets task timeout and retry settings

---

## Built-in Agent Templates

All located in `.claude/agents/agent-templates/`

### 1. `file-analyzer.json`
**Purpose**: Analyzes file structure, dependencies, and code organization
**Capabilities**:
- analyze-file-structure
- detect-dependencies
- find-imports-exports
- identify-entry-points
- map-module-relationships
- detect-circular-dependencies

### 2. `code-reviewer.json`
**Purpose**: Reviews code for quality, security, and performance
**Capabilities**:
- review-code-quality
- detect-security-issues
- identify-performance-issues
- check-best-practices
- suggest-improvements
- detect-code-smells

### 3. `test-generator.json`
**Purpose**: Generates tests and analyzes coverage
**Capabilities**:
- generate-unit-tests
- generate-integration-tests
- analyze-test-coverage
- create-mock-data
- generate-test-fixtures

### 4. `documentation-writer.json`
**Purpose**: Creates documentation, README, and API docs
**Capabilities**:
- generate-readme
- generate-api-docs
- generate-code-comments
- generate-user-guide
- generate-architecture-docs

### 5. `codebase-researcher.json`
**Purpose**: Researches codebases and answers questions
**Capabilities**:
- answer-codebase-questions
- find-implementation-patterns
- trace-code-execution
- locate-functionality
- explain-code-flow

### 6. `base-agent.json`
**Purpose**: Template for creating custom agents
**Use**: Copy this file to `custom-agents/` and customize

---

## Protocol Documentation

### `.claude/agents/protocols/task-schema.json`
JSON schema defining task structure.
- Task ID, type, priority
- Parameters and constraints
- Assigned agents
- Status and results
- Complete with examples

### `.claude/agents/protocols/agent-protocol.md`
Complete protocol documentation.
- Architecture overview
- Workflow explanation
- Task delegation process
- Result aggregation
- Error handling
- Extensibility guide

---

## Slash Commands

All located in `.claude/commands/`

### 1. `agent.md`
**Command**: `/agent <task> <target>`
**Purpose**: Execute agent tasks
**Usage**: Main entry point for using the coordinator

### 2. `agents-list.md`
**Command**: `/agents-list`
**Purpose**: List all available agents and capabilities
**Usage**: Discover what agents can do

### 3. `agents-status.md`
**Command**: `/agents-status`
**Purpose**: Show coordinator status and active tasks
**Usage**: Monitor agent system health

---

## Hooks

### `.claude/hooks/session-start.sh`
**Type**: Bash script
**Purpose**: Initializes coordinator on Claude Code session start
**Output**: Welcome message, agent list, usage examples
**Permissions**: Must be executable (chmod +x)

---

## Custom Agent Directory

### `.claude/agents/custom-agents/.gitkeep`
Placeholder for custom agent definitions.
- Copy `base-agent.json` here
- Customize for your needs
- Register in `coordinator.config.json`

---

## History Directory

### `.claude/agents/.history/.gitkeep`
Placeholder for task execution history.
- Automatically populated if persistence enabled
- Stores task results and metadata

---

## Documentation

### `.claude/agents/README.md`
**Length**: Comprehensive (~450 lines)
**Contents**:
- Overview and benefits
- Complete agent documentation
- Configuration guide
- Custom agent creation
- Use cases and examples
- Troubleshooting
- Best practices

### `.claude/agents/QUICKSTART.md`
**Length**: Quick reference (~100 lines)
**Contents**:
- 5-minute setup
- First agent task examples
- Quick reference table
- Common troubleshooting

### `.claude/agents/MANIFEST.md` (this file)
**Purpose**: Complete file listing and descriptions

---

## Directory Structure Summary

```
.claude/
├── agents/
│   ├── coordinator.config.json              # Main config
│   ├── README.md                            # Full documentation
│   ├── QUICKSTART.md                        # Quick start guide
│   ├── MANIFEST.md                          # This file
│   │
│   ├── agent-templates/                     # Built-in agents
│   │   ├── file-analyzer.json
│   │   ├── code-reviewer.json
│   │   ├── test-generator.json
│   │   ├── documentation-writer.json
│   │   ├── codebase-researcher.json
│   │   └── base-agent.json
│   │
│   ├── custom-agents/                       # Your custom agents
│   │   └── .gitkeep
│   │
│   ├── protocols/                           # Protocol documentation
│   │   ├── task-schema.json
│   │   └── agent-protocol.md
│   │
│   └── .history/                            # Task history
│       └── .gitkeep
│
├── commands/                                # Slash commands
│   ├── agent.md
│   ├── agents-list.md
│   └── agents-status.md
│
└── hooks/                                   # Session hooks
    └── session-start.sh
```

---

## File Count

- **Configuration**: 1 file (coordinator.config.json)
- **Agent Templates**: 6 files (5 built-in + 1 base)
- **Protocols**: 2 files (schema + documentation)
- **Commands**: 3 files (agent, list, status)
- **Hooks**: 1 file (session-start)
- **Documentation**: 3 files (README, QUICKSTART, MANIFEST)
- **Placeholders**: 2 files (.gitkeep files)

**Total**: 18 files

---

## Installation Checklist

- [ ] Copy `.claude/agents/` directory
- [ ] Copy `.claude/commands/` slash commands
- [ ] Copy `.claude/hooks/session-start.sh`
- [ ] Make session-start.sh executable: `chmod +x .claude/hooks/session-start.sh`
- [ ] Start new Claude Code session
- [ ] Verify with `/agents-list`
- [ ] Run first agent task: `/agent review-code <file>`

---

## Portability

This entire system is **portable across projects**:

1. **Copy the `.claude/` directory** to any Claude Code project
2. **No code changes needed** - pure configuration
3. **Works with any language/framework**
4. **Customizable** per project (add custom agents)

---

## Versioning

**Current Version**: 1.0.0

**Version Format**: MAJOR.MINOR.PATCH
- **MAJOR**: Breaking changes to protocol or structure
- **MINOR**: New agents or features
- **PATCH**: Bug fixes and improvements

---

## Support

- **Documentation**: See README.md
- **Quick Start**: See QUICKSTART.md
- **Protocol Details**: See protocols/agent-protocol.md
- **Examples**: Check agent-templates/ directory

---

**Created**: 2025-11-07
**Format**: Markdown
**License**: MIT
