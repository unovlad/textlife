#!/bin/bash

# LifeGame Auto-Sync System
# Automatically syncs MD files to JSON and triggers UI updates

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MEMORY_DIR="$SCRIPT_DIR/memory"
SYNC_SCRIPT="$MEMORY_DIR/profile_sync.js"

echo "🚀 LifeGame Sync System Starting..."

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js to run sync system."
    exit 1
fi

# Check if sync script exists
if [ ! -f "$SYNC_SCRIPT" ]; then
    echo "❌ Sync script not found at $SYNC_SCRIPT"
    exit 1
fi

# Function to run sync
run_sync() {
    echo "🔄 $(date '+%Y-%m-%d %H:%M:%S') - Running sync..."
    cd "$MEMORY_DIR" || exit 1
    
    if node profile_sync.js; then
        echo "✅ $(date '+%Y-%m-%d %H:%M:%S') - Sync completed successfully"
        
        # Update last sync time in a status file
        echo "$(date -u +"%Y-%m-%dT%H:%M:%SZ")" > "$MEMORY_DIR/last_sync.txt"
        
        return 0
    else
        echo "❌ $(date '+%Y-%m-%d %H:%M:%S') - Sync failed"
        return 1
    fi
}

# Manual sync mode
if [ "$1" = "once" ]; then
    echo "📋 Manual sync mode"
    run_sync
    exit $?
fi

# Watch mode - monitor MD files for changes
if [ "$1" = "watch" ]; then
    echo "👁️ Watch mode - monitoring MD files for changes..."
    
    # Initial sync
    run_sync
    
    # Watch for changes in context directory
    if command -v fswatch &> /dev/null; then
        echo "🔍 Using fswatch for file monitoring..."
        fswatch -o "$SCRIPT_DIR/context" | while read f; do
            echo "📁 Changes detected in context files"
            sleep 2  # Debounce
            run_sync
        done
    elif command -v inotifywait &> /dev/null; then
        echo "🔍 Using inotifywait for file monitoring..."
        while inotifywait -r -e modify,create,delete "$SCRIPT_DIR/context"; do
            echo "📁 Changes detected in context files"
            sleep 2  # Debounce
            run_sync
        done
    else
        echo "⚠️ No file watching utility found (fswatch/inotifywait)"
        echo "📅 Falling back to periodic sync every 30 seconds..."
        
        while true; do
            run_sync
            sleep 30
        done
    fi
    
    exit 0
fi

# Daemon mode - run continuous sync
if [ "$1" = "daemon" ]; then
    echo "🔧 Daemon mode - continuous background sync"
    
    # Create PID file
    PID_FILE="$MEMORY_DIR/sync_daemon.pid"
    echo $$ > "$PID_FILE"
    
    # Cleanup function
    cleanup() {
        echo "🛑 Stopping sync daemon..."
        rm -f "$PID_FILE"
        exit 0
    }
    
    # Set up signal handlers
    trap cleanup SIGTERM SIGINT
    
    # Initial sync
    run_sync
    
    # Continuous sync loop
    while true; do
        sleep 60  # Sync every minute in daemon mode
        run_sync
    done
    
    exit 0
fi

# Help/usage
echo "📖 LifeGame Sync System Usage:"
echo ""
echo "  $0 once     - Run sync once and exit"
echo "  $0 watch    - Watch MD files and sync on changes"
echo "  $0 daemon   - Run continuous background sync"
echo ""
echo "Examples:"
echo "  $0 once                 # Manual sync"
echo "  $0 watch                # Auto-sync on file changes"
echo "  $0 daemon &             # Background daemon"
echo ""
echo "Status:"
if [ -f "$MEMORY_DIR/last_sync.txt" ]; then
    LAST_SYNC=$(cat "$MEMORY_DIR/last_sync.txt")
    echo "  📊 Last sync: $LAST_SYNC"
else
    echo "  📊 Last sync: Never"
fi

if [ -f "$MEMORY_DIR/sync_daemon.pid" ]; then
    PID=$(cat "$MEMORY_DIR/sync_daemon.pid")
    if kill -0 "$PID" 2>/dev/null; then
        echo "  🔧 Daemon: Running (PID $PID)"
    else
        echo "  🔧 Daemon: Stale PID file (process not running)"
        rm -f "$MEMORY_DIR/sync_daemon.pid"
    fi
else
    echo "  🔧 Daemon: Not running"
fi

if [ -f "$MEMORY_DIR/live_data.json" ]; then
    echo "  📄 Data file: Available"
    SKILLS_COUNT=$(node -e "
        const data = require('$MEMORY_DIR/live_data.json');
        console.log(data.skills.all.length);
    " 2>/dev/null || echo "unknown")
    echo "  📈 Skills tracked: $SKILLS_COUNT"
else
    echo "  📄 Data file: Missing"
fi

echo ""
echo "🎯 Run '$0 once' to test sync functionality"
