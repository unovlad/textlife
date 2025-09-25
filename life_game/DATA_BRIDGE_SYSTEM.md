# 🌉 LifeGame Data Bridge System

## 🔹 Огляд системи

**Data Bridge System** - це автоматична система синхронізації між Markdown файлами (source of truth) та HTML UI (user interface). Вона забезпечує real-time відображення даних з MD файлів на dashboard'ах без manual copy-paste.

### Архітектура

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────┐
│   MD Files      │    │   Data Bridge    │    │     HTML UI         │
│   (Source)      │───▶│   JSON Sync      │───▶│   (Interface)       │
│                 │    │                  │    │                     │
│ • profile.md    │    │ profile_sync.js  │    │ • dashboard.html    │
│ • skills.md     │    │ sync_system.sh   │    │ • character_        │
│ • resources.md  │    │ live_data.json   │    │   progress.html     │
│ • constraints.md│    │                  │    │                     │
│ • desires.md    │    │                  │    │                     │
└─────────────────┘    └──────────────────┘    └─────────────────────┘
```

---

## 🔹 Компоненти системи

### 1. **profile_sync.js** - Основний парсер

**Локація:** `/memory/profile_sync.js`  
**Функція:** Парсить MD файли та генерує JSON для UI

**Можливості:**

- 📊 Автоматичний parsing skills.md з XP та рівнями
- 🎯 Extraction character info з profile.md
- ⚡ Resource parsing з energy levels та budget
- 📈 Dashboard metrics з live KPI
- 🚀 Exploit opportunities та speedrun data

**Запуск:**

```bash
cd memory && node profile_sync.js
```

### 2. **sync_system.sh** - Automation Manager

**Локація:** `/sync_system.sh`  
**Функція:** Автоматизація та моніторинг синхронізації

**Режими роботи:**

```bash
# Однократна синхронізація
./sync_system.sh once

# Автоматичний моніторинг файлів (рекомендовано)
./sync_system.sh watch

# Background daemon
./sync_system.sh daemon &
```

**Features:**

- 👁️ File monitoring (fswatch/inotifywait)
- 🔄 Auto-sync при змінах MD файлів
- 📊 Status tracking та error handling
- 🕐 Configurable sync intervals

### 3. **live_data.json** - Data Exchange Format

**Локація:** `/memory/live_data.json`  
**Функція:** Structured data для UI consumption

**Структура:**

```json
{
  "meta": {
    "lastSync": "2025-09-25T15:10:49.841Z",
    "version": "1.0",
    "source": "MD files auto-sync"
  },
  "character": {
    "level": 1,
    "currentXP": 0,
    "maxXP": 100,
    "xpProgress": 0
  },
  "skills": {
    "all": [...],
    "topPriority": [...],
    "readyToLevel": [...],
    "totalCount": 32,
    "averageLevel": 1.7
  },
  "speedrun": {
    "targetGoal": 3000,
    "currentRevenue": 0,
    "progress": 0,
    "daysRemaining": 97
  },
  "exploits": [...],
  "recentActions": [...]
}
```

---

## 🔹 HTML UI Integration

### Dashboard Updates

**dashboard.html:**

- ✅ Real-time speedrun progress
- ✅ Live exploit tracking
- ✅ Dynamic action logging
- ✅ Research metrics
- ✅ Auto-refresh кожні 30 секунд

**character_progress.html:**

- ✅ Live skill tracking з real XP
- ✅ Character level та progress bars
- ✅ Dynamic achievements
- ✅ Real-time quest completion

### JavaScript Integration

```javascript
// Load live data
async function loadLiveData() {
  const response = await fetch('../memory/live_data.json')
  const data = await response.json()
  updateDashboard(data)
}

// Auto-refresh
setInterval(loadLiveData, 30000)
```

---

## 🔹 Правила оновлення профілів

### 1. **Markdown файли = Source of Truth**

**ПРАВИЛО:** Всі зміни роблять в MD файлах, не в HTML UI

```markdown
❌ Не робити:

- Змінювати дані в HTML
- Hardcode values в UI
- Manual data entry в JSON

✅ Правильно:

- Оновлювати MD файли
- Запускати sync для UI update
- Використовувати automated parsing
```

### 2. **Structured Data Formats**

**Skills оновлення (skills.md):**

```markdown
| **Програмування (з AI)** | 2 | 150/200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
```

**Character updates (profile.md):**

```markdown
- **Поточний рівень:** 2
- **XP:** 150 / 200
- **Primary Goal:** $3000+/місяць
```

**Resources tracking (resources.md):**

```markdown
- **Поточний рівень:** 8/10 (Physical Energy)
- **Щомісячні витрати:** $400-600
```

### 3. **Sync Triggers**

**Автоматичні sync triggers:**

- 📁 File changes у `/context/*.md`
- ⏰ Timer-based sync (daemon mode)
- 🖱️ Manual trigger через UI commands

**Manual sync:**

```bash
# Immediate sync
./sync_system.sh once

# Check status
./sync_system.sh
```

---

## 🔹 Troubleshooting Guide

### Common Issues

**1. HTML показує fallback data замість live**

```bash
# Check JSON file exists
ls -la memory/live_data.json

# Test sync
./sync_system.sh once

# Check browser console for fetch errors
```

**2. Sync script fails**

```bash
# Check Node.js
node --version

# Test parsing
cd memory && node -e "console.log(require('./profile_sync.js').generateLiveData())"
```

**3. Auto-sync не працює**

```bash
# Check daemon status
./sync_system.sh

# Start watch mode
./sync_system.sh watch

# Check file permissions
chmod +x sync_system.sh
```

### Debug Commands

```bash
# Full system status
./sync_system.sh

# Test individual components
cd memory && node profile_sync.js

# Monitor live data changes
watch -n 5 "cat memory/live_data.json | jq '.meta.lastSync'"

# File monitoring test
fswatch -o context | head -5
```

---

## 🔹 Розширення системи

### Додавання нових MD файлів

1. **Створити parser function** у `profile_sync.js`:

```javascript
function parseNewFile() {
  const filePath = path.join(CONTEXT_DIR, 'newfile.md')
  const content = fs.readFileSync(filePath, 'utf8')
  // Parse logic here
  return parsedData
}
```

2. **Інтегрувати в generateLiveData():**

```javascript
function generateLiveData() {
  const newData = parseNewFile()

  return {
    // ... existing data
    newSection: newData,
  }
}
```

3. **Оновити HTML UI** для використання нових даних

### Додавання нових UI components

1. **Fetch live data:**

```javascript
async function loadLiveData() {
  const data = await fetch('../memory/live_data.json')
  updateNewComponent(data.newSection)
}
```

2. **Auto-refresh integration:**

```javascript
setInterval(loadLiveData, 30000)
```

---

## 🔹 Performance та Best Practices

### Optimization Tips

**File Size Management:**

- 📊 JSON compression для великих datasets
- 🗂️ Incremental sync для часто змінюваних файлів
- 💾 Caching для expensive parsing operations

**Error Handling:**

```javascript
// Robust error handling
try {
  const data = parseSkills()
} catch (error) {
  console.error('Skills parsing failed:', error)
  return fallbackSkillsData
}
```

**Performance Monitoring:**

```bash
# Sync performance
time ./sync_system.sh once

# File size tracking
ls -lh memory/live_data.json

# Memory usage
ps aux | grep node
```

### Security Considerations

- 🔒 Validate parsed data formats
- 🚫 Sanitize user input з MD files
- 📋 Regular backup of critical MD files
- 🔐 Access control для sync system files

---

## 🔹 Migration та Backup

### Backup Strategy

```bash
# Daily backup script
cp -r context context_backup_$(date +%Y%m%d)
cp memory/live_data.json memory/live_data_backup_$(date +%Y%m%d).json

# Automated backup
echo "0 23 * * * /path/to/backup_script.sh" | crontab -
```

### Data Migration

**From legacy system:**

1. Export existing data to MD format
2. Run sync to generate JSON
3. Validate UI integration
4. Deprecate old system

**Version updates:**

1. Backup current data
2. Update sync scripts
3. Test with sample data
4. Full system migration

---

## 🔹 Monitoring та Analytics

### System Health Checks

```bash
# Daily health check
./sync_system.sh once && echo "✅ Sync healthy" || echo "❌ Sync failed"

# Data integrity validation
node -e "
const data = require('./memory/live_data.json');
console.log('Skills:', data.skills.totalCount);
console.log('Last sync:', data.meta.lastSync);
console.log('Character level:', data.character.level);
"
```

### Usage Analytics

- 📊 Track sync frequency
- ⏱️ Monitor parsing performance
- 📈 UI load times analysis
- 🔄 Error rate monitoring

---

**Останнє оновлення:** 2025-09-25  
**Версія системи:** 1.0  
**Status:** Production Ready ✅

**Next Steps:**

- [ ] Quest system integration
- [ ] Two-way sync (UI → MD)
- [ ] Real-time WebSocket updates
- [ ] Advanced analytics dashboard
