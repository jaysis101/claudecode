#!/bin/bash
# Multi-Agent Coordinator Installation Script
# Version 1.0.0

set -e  # Exit on error

echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Claude Code Multi-Agent Coordinator - Installation      ║"
echo "║   Version 1.0.0                                           ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Function to check if running in correct directory
check_directory() {
    if [ ! -d ".claude/agents" ]; then
        echo "❌ Error: .claude/agents directory not found"
        echo "   Please run this script from the root of your project"
        echo "   where the .claude directory exists"
        exit 1
    fi
}

# Function to verify files
verify_files() {
    local missing_files=0

    echo "📋 Verifying installation files..."

    # Required files
    local required_files=(
        ".claude/agents/coordinator.config.json"
        ".claude/agents/agent-templates/file-analyzer.json"
        ".claude/agents/agent-templates/code-reviewer.json"
        ".claude/agents/agent-templates/test-generator.json"
        ".claude/agents/agent-templates/documentation-writer.json"
        ".claude/agents/agent-templates/codebase-researcher.json"
        ".claude/commands/agent.md"
        ".claude/commands/agents-list.md"
        ".claude/commands/agents-status.md"
        ".claude/hooks/session-start.sh"
    )

    for file in "${required_files[@]}"; do
        if [ -f "$file" ]; then
            echo "  ✓ $file"
        else
            echo "  ✗ $file (missing)"
            ((missing_files++))
        fi
    done

    if [ $missing_files -gt 0 ]; then
        echo ""
        echo "❌ $missing_files required file(s) missing"
        echo "   Please ensure all files are copied correctly"
        exit 1
    fi

    echo ""
    echo "✅ All required files present"
}

# Function to set permissions
set_permissions() {
    echo ""
    echo "🔧 Setting permissions..."

    if [ -f ".claude/hooks/session-start.sh" ]; then
        chmod +x .claude/hooks/session-start.sh
        echo "  ✓ Made session-start.sh executable"
    fi

    if [ -f ".claude/agents/install.sh" ]; then
        chmod +x .claude/agents/install.sh
        echo "  ✓ Made install.sh executable"
    fi
}

# Function to create directories
create_directories() {
    echo ""
    echo "📁 Creating directories..."

    mkdir -p .claude/agents/custom-agents
    mkdir -p .claude/agents/.history

    echo "  ✓ custom-agents/ directory ready"
    echo "  ✓ .history/ directory ready"
}

# Function to count agents
count_agents() {
    echo ""
    echo "📊 Installation Summary:"

    local builtin_agents=$(find .claude/agents/agent-templates -name "*.json" ! -name "base-agent.json" 2>/dev/null | wc -l)
    local custom_agents=$(find .claude/agents/custom-agents -name "*.json" 2>/dev/null | wc -l)

    echo "  • Built-in agents: $builtin_agents"
    echo "  • Custom agents: $custom_agents"
    echo "  • Slash commands: 3"
    echo "  • Session hooks: 1"
}

# Function to show next steps
show_next_steps() {
    echo ""
    echo "╔════════════════════════════════════════════════════════════╗"
    echo "║   ✅ Installation Complete!                                ║"
    echo "╚════════════════════════════════════════════════════════════╝"
    echo ""
    echo "Next steps:"
    echo ""
    echo "1. Start a new Claude Code session"
    echo "   → You should see the coordinator welcome message"
    echo ""
    echo "2. List available agents:"
    echo "   → /agents-list"
    echo ""
    echo "3. Run your first agent task:"
    echo "   → /agent review-code src/app.js"
    echo "   → /agent analyze-structure ."
    echo "   → /agent generate-readme"
    echo ""
    echo "4. Check system status:"
    echo "   → /agents-status"
    echo ""
    echo "Documentation:"
    echo "  • Full docs: .claude/agents/README.md"
    echo "  • Quick start: .claude/agents/QUICKSTART.md"
    echo "  • Protocol: .claude/agents/protocols/agent-protocol.md"
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
}

# Main installation flow
main() {
    check_directory
    verify_files
    create_directories
    set_permissions
    count_agents
    show_next_steps
}

# Run installation
main
