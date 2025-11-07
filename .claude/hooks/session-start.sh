#!/bin/bash
# Multi-Agent Coordinator - Session Start Hook
# This hook initializes the multi-agent coordinator system when a Claude Code session starts

echo "🤖 Multi-Agent Coordinator v1.0.0"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if coordinator configuration exists
if [ ! -f ".claude/agents/coordinator.config.json" ]; then
    echo "⚠️  Warning: Coordinator configuration not found"
    echo "   Expected: .claude/agents/coordinator.config.json"
    echo "   The multi-agent system may not function correctly"
    exit 0
fi

# Count available agents
BUILTIN_AGENTS=$(find .claude/agents/agent-templates -name "*.json" 2>/dev/null | wc -l)
CUSTOM_AGENTS=$(find .claude/agents/custom-agents -name "*.json" 2>/dev/null | wc -l)

echo "✓ Coordinator: Enabled"
echo "✓ Built-in Agents: $BUILTIN_AGENTS"
echo "✓ Custom Agents: $CUSTOM_AGENTS"

# List available agents briefly
if [ $BUILTIN_AGENTS -gt 0 ]; then
    echo ""
    echo "Available Agents:"
    for agent in .claude/agents/agent-templates/*.json; do
        if [ -f "$agent" ]; then
            # Extract agent name from JSON (basic parsing)
            agent_name=$(basename "$agent" .json)
            echo "  • $agent_name"
        fi
    done
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Usage:"
echo "  /agent <task> <target>       - Execute an agent task"
echo "  /agents-list                 - List all available agents"
echo "  /agents-status               - Show coordinator status"
echo ""
echo "Examples:"
echo "  /agent review-code src/app.js"
echo "  /agent analyze-structure backend/"
echo "  /agent generate-tests src/utils.js"
echo "  /agent research \"how does auth work?\""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
