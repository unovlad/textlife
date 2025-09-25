# 🎮 LifeGame Speedrun Command Interface

## 🔹 Primary Commands

### `/quest speedrun`

**Agent:** QuestMaster  
**Function:** Generate 3 research-backed exploit quests for 48-hour cycles  
**Web Research:** 4-5 searches on market opportunities, pricing, case studies  
**Output:** 3 actionable quests with confidence scores and citations  
**Files Updated:** `memory/actions.json`, `memory/web_research/quest_[timestamp].json`

**Usage Example:**

```
/quest speedrun
```

### `/exploit scan {topic}`

**Agent:** Exploiter  
**Function:** Deep market research and compound exploit identification  
**Web Research:** 5 diverse angle searches (market, cases, pricing, growth, risks)  
**Output:** Primary exploit + 2 backups with 48h test protocol  
**Files Updated:** `memory/web_research/exploit_[timestamp].json`, `memory/actions.json`

**Usage Examples:**

```
/exploit scan tiktok ai consulting
/exploit scan ukrainian pricing arbitrage
/exploit scan automation consulting
```

### `/plan today`

**Agent:** Planner  
**Function:** Create speedrun daily schedule with exploit prioritization  
**Web Research:** 3 searches on productivity hacks, optimal schedules, market timing  
**Output:** Time-blocked schedule with energy optimization  
**Files Updated:** `ui/today_schedule.md`, `memory/agents_history.json`

### `/analyze leverage`

**Agent:** Analyst  
**Function:** Identify highest ROI opportunities from current data  
**Web Research:** 3-4 searches on market benchmarks, ROI data, leverage points  
**Output:** Ranked opportunities with confidence scores and expected returns  
**Files Updated:** `memory/web_research/analysis_[timestamp].json`

### `/log "{action}" {time} reward:{amount}`

**Agent:** Scribe  
**Function:** Manual activity logging with reward tracking  
**Web Research:** None (logging only)  
**Output:** Updated action log  
**Files Updated:** `memory/actions.json`

**Usage Examples:**

```
/log "client outreach" 45m reward:+$0
/log "completed pitch" 2h reward:+$150
/log "network meeting" 1h reward:lead
```

## 🔹 Advanced Commands

### `/profile update`

**Agent:** Profiler  
**Function:** Interactive profile improvement with market benchmarking  
**Web Research:** 3 searches on market standards, typical rates, benchmarks  
**Output:** Updated profile with realistic targets  
**Files Updated:** `context/profile.md`

### `/exploit compound`

**Agent:** Exploiter  
**Function:** Combine multiple exploits for 10x effect  
**Web Research:** 4 searches on compound strategies, case studies  
**Output:** Integrated exploit strategy

### `/analyze weekly`

**Agent:** Analyst  
**Function:** Weekly performance analysis with market comparison  
**Web Research:** 3 searches on industry benchmarks, performance metrics  
**Output:** Performance report with optimization recommendations

### `/scribe report`

**Agent:** Scribe  
**Function:** Generate activity summary and patterns analysis  
**Web Research:** None  
**Output:** Activity report with insights

## 🔹 System Commands

### `/status`

**Function:** Show current system state  
**Output:** Active quests, recent actions, system health

### `/memory clean`

**Function:** Archive old web research and optimize memory  
**Output:** Cleaned memory with archived data

### `/dashboard refresh`

**Function:** Update dashboard with latest data  
**Output:** Refreshed UI with current metrics

## 🔹 Command Flow Examples

### Daily Speedrun Workflow

```bash
# Morning (8:00 AM)
/quest speedrun                    # Generate today's exploits
/plan today                        # Create time-blocked schedule
/analyze leverage                  # Prioritize highest ROI activities

# Throughout Day
/log "outreach sent" 30m reward:0 # Log activities as completed
/exploit scan "new opportunity"    # Research emerging opportunities

# Evening (8:00 PM)
/scribe report                     # Review day's progress
/analyze weekly                    # Weekly pattern analysis (Fridays)
```

### Research-First Exploit Development

```bash
# Step 1: Deep Market Research
/exploit scan "AI automation consulting"

# Step 2: Generate Actionable Quests
/quest speedrun

# Step 3: Plan Execution
/plan today

# Step 4: Execute & Log
/log "exploit test started" 4h reward:testing
/log "first results" 2h reward:+$50

# Step 5: Analyze & Iterate
/analyze leverage
/exploit compound
```

## 🔹 Output Standards

All agent commands must return:

1. **Action Summary** (3-6 lines)
2. **Concrete Next Steps** (3 items, 48h timeframe)
3. **Research Citations** (3-5 sources with URLs)
4. **Confidence Score** (0-1 based on research depth)
5. **Risk Assessment** (what could go wrong + mitigation)
6. **Success Metrics** (measurable KPIs)

## 🔹 Memory Integration

Every command automatically:

- Saves web research to `memory/web_research/`
- Updates `memory/actions.json` with new activities
- Logs agent decisions to `memory/agents_history.json`
- Creates cross-references between related research

## 🔹 Web Research Standards

All research-enabled commands follow:

- **Minimum 3 searches** (QuestMaster: 4, Exploiter: 5)
- **Diverse angle approach** (market, cases, pricing, growth, risks)
- **Source validation** (multiple sources per insight)
- **Context relevance** (how findings apply to Vlad specifically)
- **Confidence scoring** (based on research depth and source quality)

---

**Usage:** Copy any command above into Cursor chat to execute  
**Note:** All commands with web research will show "Searching..." status and citations in output
