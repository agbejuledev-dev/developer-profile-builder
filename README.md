<img width="936" height="479" alt="Screenshot 2026-05-09 131416" src="https://github.com/user-attachments/assets/d556db60-a056-4724-8e9f-b77414962590" />
<img width="936" height="479" alt="Screenshot 2026-05-09 131416" src="https://github.com/user-attachments/assets/195ec1f1-ac2b-4cb3-9c64-f21e0d827ae5" />
<img width="948" height="469" alt="Screenshot 2026-05-09 131401" src="https://github.com/user-attachments/assets/a507e8c5-d097-46be-9ac0-03d135186d5e" />
<img width="951" height="505" alt="Screenshot 2026-05-09 131335" src="https://github.com/user-attachments/assets/7d060ee6-93a5-466a-ac7d-918320f47609" />
<img width="944" height="492" alt="Screenshot 2026-05-09 131234" src="https://github.com/user-attachments/assets/09c20e9f-dc17-41d4-b0dd-0c7ba4c05832" />
<img width="1920" height="1080" alt="Screenshot (25)" src="https://github.com/user-attachments/assets/3a563f62-c12e-427a-9d05-08edafc0c246" />
# Developer Profile Builder

A Stage 1 promotional assignment built with vanilla JavaScript (ES6+). The script processes a cohort of developers building profile cards, ranking by experience, tracking mentor workloads, and more  all without mutating the original data.


## 👤 About Me

| **Name** | Oluwatobiloba Agbejule |
| **Track** | React Intermediate |
| **Assignment** | Stage 1 Promotional Assessment |


## 🚀 How to Run

Make sure you have [Node.js](https://nodejs.org) installed, then:

 bash
git clone https://github.com/agbejuledev-dev/developer-profile-builder.git
cd developer-profile-builder
node profileBuilder.js


No installs needed. No dependencies. Just Node.

## 📋 What It Does

**Step 1 — Profile Cards**
Builds a formatted card for each developer using parameter destructuring, optional chaining for null mentors, and template literals for clean output.

**Step 2 — Unique Skills Pool**
Uses `.flatMap()` to merge all skill arrays, `Set` to remove duplicates, then sorts them alphabetically.

**Step 3 — Track Summary**
Groups developers by track using `.filter()` and `.reduce()` to calculate total developers, availability, and completed projects per track.

**Step 4 — Add a Developer**
Adds a new developer using the spread operator — the original array is never touched.

**Step 5 — Update a Developer**
Updates Emeka Nwosu's skills and availability using `.map()` and spread syntax, without mutating the original data.

**Step 6 — Mentor Workload**
Uses `.reduce()` to count how many developers each mentor is responsible for. Handles null mentors with optional chaining and nullish coalescing.

**Step 7 — Experience Ranking**
Sorts a copy of the developers array by total projects (completed + ongoing) and displays a leaderboard with 🥇🥈🥉 medals.


## 🧠 ES6+ Features Used

| Feature | Where & Why |
| **Destructuring** | Step 1 — pulls fields directly from the dev object in the function parameter |
| **Optional chaining `?.`** | Steps 1 & 6 — safely accesses `mentor.name` without crashing when mentor is null |
| **Nullish coalescing `??`** | Steps 1 & 6 — provides fallback values only when something is null/undefined |
| **Spread operator `...`** | Steps 4 & 5 — copies arrays and objects without mutation |
| **Template literals** | Throughout — embeds variables cleanly into strings |
| **Arrow functions** | Throughout — concise callback syntax |
| **`.map()`** | Steps 1, 3, 7 — transforms arrays into new arrays |
| **`.filter()`** | Step 3 — isolates developers by track |
| **`.reduce()`** | Steps 3 & 6 — accumulates totals from arrays |
| **`.flatMap()`** | Step 2 — flattens nested skill arrays in one step |
| **`Set`** | Step 2 — removes duplicate skills instantly |

## 📸 Sample Output

STEP 1: PROFILE CARDS

┌─────────────────────────────────────────┐
│  👤 Amara Johnson                        │
│  🎯 Track    : Frontend                  │
│  ✅ Available                            │
│  🛠  Skills   : HTML, CSS, JavaScript... │
│  📁 Completed: 8                         │
│  🔄 Ongoing  : 2                         │
│  🧑‍🏫 Mentor   : Sarah Chen               │
│  📚 Specialty: React                     │
└─────────────────────────────────────────┘

STEP 7: EXPERIENCE RANKING

  🏆 Developer Experience Ranking:
  🥇 # 1  Fatima Hassan      | Frontend   | ✅ 10 done  🔄 1 ongoing  (11 total)
  🥈 # 2  Amara Johnson      | Frontend   | ✅ 8 done  🔄 2 ongoing  (10 total)
  🥉 # 3  Zara Ahmed         | Backend    | ✅ 7 done  🔄 2 ongoing  (9 total)


## 📁 Project Structure

developer-profile-builder/
└── profileBuilder.js    # main script — all 7 steps
└── README.md            # this file
