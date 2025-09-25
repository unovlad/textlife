#!/usr/bin/env node

/**
 * LifeGame MD→JSON Sync Bridge
 * Automatically syncs data from Markdown files to JSON for UI consumption
 */

const fs = require('fs')
const path = require('path')

const LIFE_GAME_ROOT = path.resolve(__dirname, '..')
const CONTEXT_DIR = path.join(LIFE_GAME_ROOT, 'context')
const MEMORY_DIR = path.join(LIFE_GAME_ROOT, 'memory')
const OUTPUT_FILE = path.join(MEMORY_DIR, 'live_data.json')

/**
 * Parse skills.md to extract skill levels and XP
 */
function parseSkills() {
  const skillsPath = path.join(CONTEXT_DIR, 'skills.md')
  const content = fs.readFileSync(skillsPath, 'utf8')

  const skills = []
  const skillLines = content.match(/\|.*?\|.*?\|.*?\|.*?\|.*?\|.*?\|.*?\|/g)

  if (skillLines) {
    skillLines.slice(1).forEach((line) => {
      // Skip header
      if (line.includes('---')) return // Skip separator

      const parts = line.split('|').map((p) => p.trim())
      if (parts.length >= 8 && parts[1] && !parts[1].includes('Навичка')) {
        const name = parts[1].replace(/\*\*/g, '')
        const level = parseInt(parts[2]) || 0
        const currentXP = parseInt(parts[3].split('/')[0]) || 0
        const maxXP = parseInt(parts[3].split('/')[1]) || 100
        const priority = parts[5]

        skills.push({
          name,
          level,
          currentXP,
          maxXP,
          priority,
          progress: Math.round((currentXP / maxXP) * 100),
        })
      }
    })
  }

  return skills
}

/**
 * Parse profile.md to extract character info
 */
function parseProfile() {
  const profilePath = path.join(CONTEXT_DIR, 'profile.md')
  const content = fs.readFileSync(profilePath, 'utf8')

  // Extract basic character info
  const levelMatch = content.match(/\*\*Поточний рівень:\*\* (\d+)/)
  const xpMatch = content.match(/\*\*XP:\*\* (\d+) \/ (\d+)/)
  const speedrunGoal = content.match(/\*\*Primary Goal:\*\* \$(\d+)\+\/місяць/)

  return {
    level: levelMatch ? parseInt(levelMatch[1]) : 1,
    currentXP: xpMatch ? parseInt(xpMatch[1]) : 0,
    maxXP: xpMatch ? parseInt(xpMatch[2]) : 100,
    speedrunGoal: speedrunGoal ? parseInt(speedrunGoal[1]) : 3000,
    lastUpdate: new Date().toISOString(),
  }
}

/**
 * Parse resources.md to extract current resources
 */
function parseResources() {
  const resourcesPath = path.join(CONTEXT_DIR, 'resources.md')
  const content = fs.readFileSync(resourcesPath, 'utf8')

  // Extract energy levels
  const physicalMatch = content.match(/\*\*Поточний рівень:\*\* (\d+)\/10/)
  const cognitiveMatch = content.match(/\*\*Поточний рівень:\*\* (\d+)\/10/)
  const budgetMatch = content.match(/\*\*Щомісячні витрати:\*\* \$(\d+)-(\d+)/)

  return {
    energy: {
      physical: physicalMatch ? parseInt(physicalMatch[1]) : 7,
      cognitive: cognitiveMatch ? parseInt(cognitiveMatch[1]) : 8,
      emotional: 7, // Default from file
    },
    budget: {
      monthly: budgetMatch
        ? `$${budgetMatch[1]}-${budgetMatch[2]}`
        : '$300-500',
      available: '$100-200',
    },
    timeToday: {
      totalAvailable: 12,
      productiveRemaining: 8,
      energyPeak: '08:00-12:00',
    },
  }
}

/**
 * Parse dashboard.md to extract current metrics
 */
function parseDashboard() {
  const dashboardPath = path.join(CONTEXT_DIR, 'dashboard.md')
  if (!fs.existsSync(dashboardPath)) return {}

  const content = fs.readFileSync(dashboardPath, 'utf8')

  const questCompletionMatch = content.match(
    /Quest Completion Rate:\*\* (\d+)\/(\d+)/
  )
  const xpTodayMatch = content.match(/XP Earned Today:\*\* (\d+) XP/)
  const energyMatch = content.match(/Energy Level:\*\* (\d+)\/10/)
  const moodMatch = content.match(/Mood:\*\* (\d+)\/10/)

  return {
    questCompletion: questCompletionMatch
      ? `${questCompletionMatch[1]}/${questCompletionMatch[2]}`
      : '0/0',
    xpToday: xpTodayMatch ? parseInt(xpTodayMatch[1]) : 0,
    energy: energyMatch ? parseInt(energyMatch[1]) : 8,
    mood: moodMatch ? parseInt(moodMatch[1]) : 9,
  }
}

/**
 * Generate live data JSON for UI consumption
 */
function generateLiveData() {
  const skills = parseSkills()
  const character = parseProfile()
  const resources = parseResources()
  const dashboard = parseDashboard()

  // Calculate derived metrics
  const topSkills = skills
    .filter((s) => s.priority === '🔥 Високий')
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 5)

  const readyToLevel = skills
    .filter((s) => s.progress >= 80)
    .sort((a, b) => b.progress - a.progress)

  const speedrunProgress = Math.round(
    (character.currentXP / (character.speedrunGoal * 10)) * 100
  )

  const liveData = {
    meta: {
      lastSync: new Date().toISOString(),
      version: '1.0',
      source: 'MD files auto-sync',
    },
    character: {
      ...character,
      xpProgress: Math.round((character.currentXP / character.maxXP) * 100),
    },
    speedrun: {
      targetGoal: character.speedrunGoal,
      currentRevenue: 0, // TODO: Track from actions.json
      progress: speedrunProgress,
      daysRemaining: Math.ceil(
        (new Date('2025-12-31') - new Date()) / (1000 * 60 * 60 * 24)
      ),
    },
    skills: {
      all: skills,
      topPriority: topSkills,
      readyToLevel: readyToLevel,
      totalCount: skills.length,
      averageLevel:
        Math.round(
          (skills.reduce((sum, s) => sum + s.level, 0) / skills.length) * 10
        ) / 10,
    },
    resources: resources,
    dashboard: dashboard,
    exploits: [
      {
        name: 'TikTok → AI Consulting Pipeline',
        timeRemaining: '36h',
        confidence: 85,
        status: 'testing',
      },
      {
        name: 'Ukrainian Pricing Arbitrage',
        timeRemaining: '12h',
        confidence: 70,
        status: 'active',
      },
      {
        name: 'AI Automation Consulting',
        timeRemaining: 'planning',
        confidence: 90,
        status: 'planning',
      },
    ],
    recentActions: [
      {
        time: '14:30',
        action: 'Profile analysis completed',
        reward: '+50 XP',
        type: 'analysis',
      },
      {
        time: '12:15',
        action: 'Gaps identified and documented',
        reward: '+25 XP',
        type: 'planning',
      },
    ],
  }

  return liveData
}

/**
 * Main sync function
 */
function syncData() {
  try {
    console.log('🔄 Starting MD→JSON sync...')

    const liveData = generateLiveData()

    // Ensure memory directory exists
    if (!fs.existsSync(MEMORY_DIR)) {
      fs.mkdirSync(MEMORY_DIR, { recursive: true })
    }

    // Write live data
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(liveData, null, 2))

    console.log('✅ Sync completed successfully!')
    console.log(`📊 Data written to: ${OUTPUT_FILE}`)
    console.log(`📈 Skills tracked: ${liveData.skills.totalCount}`)
    console.log(`🎯 Character level: ${liveData.character.level}`)
    console.log(`⚡ Speedrun progress: ${liveData.speedrun.progress}%`)

    return liveData
  } catch (error) {
    console.error('❌ Sync failed:', error.message)
    throw error
  }
}

// Run sync if called directly
if (require.main === module) {
  syncData()
}

module.exports = { syncData, generateLiveData }
