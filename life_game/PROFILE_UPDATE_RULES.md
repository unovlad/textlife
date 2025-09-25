# 📋 Правила оновлення профілів LifeGame

## 🔹 Основні принципи

### 1. **Markdown файли = Source of Truth**

**GOLDEN RULE:** Всі дані живуть у MD файлах. JSON та UI - тільки відображення.

```markdown
✅ ПРАВИЛЬНО:

- Оновлювати context/\*.md файли
- Запускати sync для UI update
- Використовувати structured formats
- Дотримуватися parsing rules

❌ НЕПРАВИЛЬНО:

- Змінювати дані в HTML
- Редагувати JSON файли вручну
- Hardcode values в UI
- Ігнорувати format standards
```

---

## 🔹 Структуровані формати даних

### Profile.md Updates

**Character level та XP:**

```markdown
- **Поточний рівень:** 2
- **XP:** 150 / 200
```

**Speedrun цілі:**

```markdown
- **Primary Goal:** $3000+/місяць до кінця 2025
```

**Status updates:**

```markdown
- **Статус:** ⚡ Active Development Phase
```

### Skills.md Updates

**Таблиця навичок (CRITICAL FORMAT):**

```markdown
| **Програмування (з AI)** | 2 | 150/200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
| **JavaScript/TypeScript** | 1 | 90/100 | 10 | 3 | 🟡 Середній | 2025-09-25 |
```

**Parsing rules:**

- Column 1: Skill name (може мати `**bold**`)
- Column 2: Current level (integer)
- Column 3: Current XP/Max XP (format: `150/200`)
- Column 4: XP to next level (integer)
- Column 5: Target level (integer)
- Column 6: Priority (🔥/🟡/🔵)
- Column 7: Last update date

### Resources.md Updates

**Energy levels:**

```markdown
- **Поточний рівень:** 8/10 ⚡ HIGH (Physical)
- **Поточний рівень:** 7/10 ✅ GOOD (Cognitive)
```

**Budget tracking:**

```markdown
- **Щомісячні витрати:** $400-600
- **Інвестиційний бюджет:** $150-250/місяць
```

**Time availability:**

```markdown
- **Продуктивний час:** 6-8 годин (пн-пт: 8-10 год/день)
```

### Dashboard.md Updates

**Daily KPI:**

```markdown
- **Quest Completion Rate:** 3/5 (60%) - сьогодні
- **XP Earned Today:** 75 XP
- **Energy Level:** 8/10 ⚡
- **Mood:** 9/10 😊
```

**Goal progress:**

```markdown
- [ ] **Стабільний дохід $500+/місяць** 📊 Progress: 25% | Target: Q1 2025
```

---

## 🔹 Sync Workflow

### Manual Sync Process

```bash
# 1. Оновити MD файли
vim context/skills.md
vim context/profile.md

# 2. Запустити синхронізацію
./sync_system.sh once

# 3. Перевірити результат
open ui/dashboard.html
```

### Automated Sync (Recommended)

```bash
# Запустити file monitoring
./sync_system.sh watch &

# Тепер будь-які зміни в context/*.md
# автоматично sync'яться до UI
```

### Validation Checks

```bash
# Перевірити статус sync
./sync_system.sh

# Валідувати JSON output
node -e "console.log(require('./memory/live_data.json').meta)"

# Test parsing individual files
cd memory && node -e "
const sync = require('./profile_sync.js');
console.log('Skills:', sync.parseSkills().length);
"
```

---

## 🔹 Update Guidelines per File

### context/profile.md

**Що можна змінювати:**

- Character level та XP
- Speedrun goals та progress
- Background information
- Current challenges та situation

**Critical parsing points:**

- `**Поточний рівень:** NUMBER`
- `**XP:** NUMBER / NUMBER`
- `**Primary Goal:** $NUMBER+/місяць`

**Example update:**

```markdown
- **Поточний рівень:** 2
- **XP:** 175 / 200
- **Primary Goal:** $3000+/місяць до кінця 2025
```

### context/skills.md

**Що можна змінювати:**

- Skill levels та XP values
- Priority assignments (🔥/🟡/🔵)
- Target levels
- Last update dates

**CRITICAL:** Дотримуватися table format

```markdown
| **Skill Name** | Level | XP/Max | To Next | Target | Priority | Updated |
```

**Безпечні операції:**

```bash
# Add XP to skill
Find: | **Programming** | 1 | 70/100 | 30 | 4 | 🔥 Високий | 2025-09-24 |
Replace: | **Programming** | 1 | 95/100 | 5 | 4 | 🔥 Високий | 2025-09-25 |

# Level up skill
Find: | **Programming** | 1 | 100/100 | 0 | 4 | 🔥 Високий | 2025-09-25 |
Replace: | **Programming** | 2 | 0/200 | 200 | 4 | 🔥 Високий | 2025-09-25 |
```

### context/resources.md

**Що можна змінювати:**

- Energy levels (format: `8/10`)
- Budget ranges (format: `$400-600`)
- Time availability
- Resource constraints

**Safe patterns:**

```markdown
- **Поточний рівень:** 8/10 ⚡ HIGH
- **Щомісячні витрати:** $500-700
- **Продуктивний час:** 7-9 годин
```

### context/desires.md

**Що можна змінювати:**

- Goal progress percentages
- Timeline updates
- Priority changes (Must/Should/Could/Won't)
- Target metrics

**Format examples:**

```markdown
- [ ] **Goal Name** 📊 Progress: 45% | Target: Q2 2025
- [x] **Completed Goal** ✅ DONE | Achieved: 2025-09-25
```

---

## 🔹 Common Mistakes та Fixes

### ❌ Mistake: Manual JSON editing

```bash
# WRONG - editing JSON directly
vim memory/live_data.json

# RIGHT - update source MD file
vim context/skills.md
./sync_system.sh once
```

### ❌ Mistake: Broken table formatting

```markdown
# WRONG - broken pipe formatting

| Programming | 2 | 150/200 |50| 4 | High | Today |

# RIGHT - proper spacing and formatting

| **Programming** | 2 | 150/200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
```

### ❌ Mistake: Inconsistent date formats

```markdown
# WRONG - inconsistent dates

| **Skill** | 2 | 150/200 | 50 | 4 | 🔥 Високий | today |
| **Other** | 1 | 80/100 | 20 | 3 | 🟡 Середній | 25/09/2025 |

# RIGHT - consistent ISO dates

| **Skill** | 2 | 150/200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
| **Other** | 1 | 80/100 | 20 | 3 | 🟡 Середній | 2025-09-25 |
```

### ❌ Mistake: Invalid XP formats

```markdown
# WRONG - invalid XP format

| **Skill** | 2 | 150 out of 200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
| **Other** | 1 | 80/100/120 | 20 | 3 | 🟡 Середній | 2025-09-25 |

# RIGHT - strict XP/MAX format

| **Skill** | 2 | 150/200 | 50 | 4 | 🔥 Високий | 2025-09-25 |
| **Other** | 1 | 80/100 | 20 | 3 | 🟡 Середній | 2025-09-25 |
```

---

## 🔹 Advanced Operations

### Bulk Updates

**Adding XP to multiple skills:**

```bash
# Use find/replace in editor
Find: | (\*\*.*?\*\*) | (\d+) | (\d+)/(\d+) |
Replace: | $1 | $2 | $((expression))/400 |

# Then run sync
./sync_system.sh once
```

### Schema Changes

**Adding new skill categories:**

1. **Update skills.md structure** (add new sections)
2. **Modify profile_sync.js** parsing logic if needed
3. **Update UI components** to display new categories
4. **Test sync thoroughly:**

```bash
# Test parsing
cd memory && node -e "
const skills = require('./profile_sync.js').parseSkills();
console.log('New categories:', skills.map(s => s.category));
"
```

### Data Migration

**Changing skill XP scales:**

1. **Backup current data:**

```bash
cp -r context context_backup_$(date +%Y%m%d)
```

2. **Update scale systematically:**

```bash
# Example: multiply all XP by 10
sed -i 's/|\s*\([0-9]*\)\/\([0-9]*\)\s*|/| $((\1*10))\/$((\2*10)) |/g' context/skills.md
```

3. **Validate and sync:**

```bash
./sync_system.sh once
node -e "console.log(require('./memory/live_data.json').skills.all)"
```

---

## 🔹 Debugging та Troubleshooting

### Sync Issues

**Problem:** HTML показує старі дані

```bash
# Solution:
./sync_system.sh once
# Hard refresh browser: Cmd+Shift+R
```

**Problem:** Parsing errors

```bash
# Debug individual files:
cd memory && node -e "
try {
  const skills = require('./profile_sync.js').parseSkills();
  console.log('✅ Skills parsed:', skills.length);
} catch(e) {
  console.error('❌ Skills error:', e.message);
}
"
```

**Problem:** Invalid table format

```bash
# Validate table structure:
grep -n "|.*|.*|.*|" context/skills.md
# Should show consistent pipe-separated columns
```

### Data Validation

**Check skill XP consistency:**

```bash
node -e "
const data = require('./memory/live_data.json');
data.skills.all.forEach(skill => {
  if (skill.currentXP > skill.maxXP) {
    console.warn('⚠️ Invalid XP:', skill.name, skill.currentXP, '>', skill.maxXP);
  }
});
"
```

**Monitor sync frequency:**

```bash
# Check last sync time
cat memory/last_sync.txt

# Monitor real-time syncs
tail -f memory/sync.log
```

---

## 🔹 Best Practices

### 1. **Regular Backups**

```bash
# Daily backup of critical data
cp -r context context_backup_$(date +%Y%m%d)

# Automated backup script
echo "0 23 * * * /path/to/backup_context.sh" | crontab -
```

### 2. **Consistent Updates**

- Оновлюй MD файли щодня
- Запускай sync після кожної зміни
- Перевіряй UI consistency
- Веди історію змін

### 3. **Data Integrity**

- Використовуй structured formats
- Валідуй зміни перед commit
- Тестуй parsing після schema changes
- Моніторь error logs

### 4. **Performance**

- Мінімізуй розмір MD файлів
- Уникай частих sync операцій
- Використовуй watch mode для auto-sync
- Оптимізуй parsing regex patterns

---

**Останнє оновлення:** 2025-09-25  
**Версія правил:** 1.0  
**Status:** Production Ready ✅

Дотримуйся цих правил для підтримки цілісності та функціональності LifeGame системи!
