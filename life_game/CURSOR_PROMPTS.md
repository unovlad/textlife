# 🎮 Ready-to-Use Cursor Prompts for LifeGame Speedrun

## 🔹 Primary Agent Commands

### 🎯 QuestMaster Speedrun Command

```
Context: Read context/profile.md speedrun parameters and memory/actions.json current state

Mode: SPEEDRUN_QUEST_GENERATION

Requirements:
1. Execute 4-5 web searches on immediate monetization opportunities:
   - "AI consulting freelance rates 2025 market demand"
   - "TikTok creator to consultant transition case studies"
   - "Ukrainian developer pricing vs global clients arbitrage"
   - "fastest monetization strategies tech content creators"
   - "48 hour business validation experiments 2025"

2. Generate 3 exploit quests with research backing:
   - Each quest: goal, 3 steps, success metric, timeframe (48h), confidence score
   - Include source citations from web research
   - Add risk assessment and validation methods

3. Save results:
   - Web research → memory/web_research/quest_[timestamp].json
   - Generated quests → memory/actions.json
   - Agent decision log → memory/agents_history.json

Output format: Research summary + 3 research-backed exploit quests + meta-analysis

Execute: /quest speedrun
```

### 🚀 Exploiter Deep Scan Command

```
Context: Profile speedrun parameters, recent agent outputs, active quests from memory/

Mode: DEEP_EXPLOIT_RESEARCH

Requirements:
1. Execute 5 diverse angle web searches on "{topic}":
   - Market analysis: "[topic] market size demand trends 2025"
   - Case studies: "[topic] success stories revenue timeline examples"
   - Pricing intelligence: "[topic] pricing rates comparison arbitrage"
   - Growth methods: "[topic] rapid scaling tactics 2024"
   - Risk assessment: "[topic] common failures lessons learned"

2. Generate exploit strategy:
   - 1 primary exploit (85%+ confidence)
   - 2 backup exploits (70%+ confidence)
   - 48-hour testing protocol
   - Compound strategy for 10x effect

3. Save complete research trail with citations

Output: Deep scan report + primary exploit + testing protocol + backup strategies

Execute: /exploit scan {topic}
```

### 🗓️ Planner Speedrun Schedule

```
Context: Active exploits from memory/actions.json, profile energy patterns, speedrun goals

Mode: SPEEDRUN_DAILY_PLANNING

Requirements:
1. Execute 3 web searches:
   - "optimal daily schedule for ADHD entrepreneurs 2025"
   - "high energy productivity blocks time management"
   - "market timing for freelance outreach optimal hours"

2. Create speedrun daily plan:
   - 08:00-12:00: High-impact exploit block (primary opportunity)
   - 13:00-17:00: Momentum activities (network, quick wins, research)
   - 19:00-21:00: Learning & optimization (just-in-time only)
   - Include anti-pattern avoidance rules

3. Save to ui/today_schedule.md and memory/agents_history.json

Output: Time-blocked speedrun schedule + energy optimization + research insights

Execute: /plan today
```

### 📊 Analyst Leverage Detection

```
Context: All data from memory/ directory - actions, web research, agent history

Mode: LEVERAGE_POINT_ANALYSIS

Requirements:
1. Execute 3-4 web searches:
   - "highest ROI freelance activities 2025 benchmark data"
   - "leverage multipliers content creator business transition"
   - "market inefficiencies AI consulting pricing 2025"
   - "fastest path $3k monthly revenue case studies"

2. Analyze current activities for leverage points:
   - Identify 10x+ ROI opportunities
   - Rank activities by velocity to revenue
   - Find bottlenecks slowing progress
   - Detect compound opportunity patterns

3. Save analysis with confidence scores and research backing

Output: Ranked opportunities + leverage analysis + velocity metrics + recommendations

Execute: /analyze leverage
```

### 📝 Scribe Activity Logging

```
Context: Current memory/actions.json state

Mode: ACTIVITY_LOGGING

Requirements:
1. Parse log command: /log "{action}" {time} reward:{amount}
2. Add structured entry to memory/actions.json:
   - timestamp, activity, duration, outcome/reward
   - integration with existing activity timeline
3. No web research required (logging only)
4. Update activity patterns for analyst review

Output: Confirmation + updated log + activity summary

Execute: /log "completed client outreach" 45m reward:+2leads
```

## 🔹 Advanced Command Templates

### 🔗 Compound Exploit Generation

```
Context: All recent web research from memory/web_research/, active exploits, profile assets

Mode: COMPOUND_EXPLOIT_STRATEGY

Requirements:
1. Execute 4 web searches on compound strategies:
   - "multi-channel monetization creator business models"
   - "asset leverage strategies content to consulting"
   - "compound growth hacks successful cases 2024"
   - "parallel revenue stream development examples"

2. Analyze intersection opportunities:
   - TikTok + AI expertise + Ukrainian pricing combination
   - Content → Leads → Consulting → Products pipeline
   - Network effects and referral multiplication
   - Platform arbitrage across different markets

3. Design integrated testing approach

Output: Compound strategy + integrated test protocol + resource requirements

Execute: /exploit compound
```

### 🎪 Weekly Experiment Batch

```
Context: Profile, goals, available resources, market research history

Mode: WEEKLY_EXPERIMENT_DESIGN

Requirements:
1. Execute 5 web searches for weekly opportunities:
   - "weekly sprint experiments startup validation"
   - "rapid testing methodologies business ideas"
   - "week-long revenue generation challenges"
   - "market window opportunities this week"
   - "trending topics AI consulting November 2025"

2. Design 7-day experiment batch:
   - 3 parallel micro-experiments
   - Daily check-in protocols
   - Pivot criteria and backup plans
   - Success metrics and failure thresholds

Output: Weekly experiment plan + daily protocols + success criteria

Execute: /batch weekly
```

## 🔹 Research Quality Templates

### Web Research Query Patterns

**Market Analysis:**

- "[niche] market size demand growth rate 2025"
- "[service] pricing benchmark rates comparison"
- "[industry] emerging opportunities trends"

**Case Studies:**

- "[strategy] success stories revenue timeline"
- "[method] fastest results case studies"
- "[approach] failure analysis lessons learned"

**Validation:**

- "[idea] market demand validation methods"
- "[service] client testimonials results proof"
- "[strategy] risk assessment mitigation"

**Competitive Intelligence:**

- "[niche] competitor analysis pricing gaps"
- "[market] underserved segments opportunities"
- "[service] differentiation positioning strategies"

**Growth Hacking:**

- "[channel] rapid growth scaling examples"
- "[method] automation efficiency improvements"
- "[technique] network effects multiplication"

## 🔹 Quick Command Reference

```bash
# Daily Speedrun Workflow
/quest speedrun                 # Generate today's research-backed exploits
/plan today                     # Create energy-optimized schedule
/analyze leverage               # Identify highest ROI activities

# Deep Research & Strategy
/exploit scan "topic"           # 5-angle deep market research
/exploit compound               # Multi-exploit combination strategy

# Activity Tracking
/log "action" time reward:$     # Manual activity logging
/scribe report                  # Generate activity summary

# System Maintenance
/memory clean                   # Archive old research data
/dashboard refresh              # Update UI with latest metrics
```

## 🔹 Agent Invocation Examples

### Morning Speedrun Startup

```
Hey! Let's start today's speedrun. Execute these in sequence:

1. /quest speedrun
2. /plan today
3. /analyze leverage

I want all agents to do their full web research (4-5 searches each) and give me a coordinated strategy for today's highest-ROI activities.
```

### Opportunity Deep Dive

```
I found a potential opportunity in [specific area]. Run:

/exploit scan "[specific opportunity]"

Do the full 5-angle research and give me a complete exploit strategy with 48h testing protocol. I want to see all the market evidence and case studies that support this.
```

### End of Day Analysis

```
Time to analyze today's progress:

/scribe report
/analyze leverage

Show me what worked, what didn't, and what the research suggests for tomorrow's priorities.
```

---

**Usage:** Copy any prompt above directly into Cursor chat to execute  
**Note:** All research-enabled commands will show web search progress and include citations in results
