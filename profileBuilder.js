const developers = [
  {
    id: 1,
    name: "Amara Johnson",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    projects: { completed: 8, ongoing: 2 },
    isAvailable: true,
    mentor: { name: "Sarah Chen", specialty: "React" }
  },
  {
    id: 2,
    name: "Chidi Okafor",
    track: "Backend",
    skills: ["Python", "Django", "SQL"],
    projects: { completed: 5, ongoing: 3 },
    isAvailable: false,
    mentor: { name: "James Udo", specialty: "System Design" }
  },
  {
    id: 3,
    name: "Fatima Hassan",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
    projects: { completed: 10, ongoing: 1 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: true,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" }
  },
  {
    id: 5,
    name: "Zara Ahmed",
    track: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
    projects: { completed: 7, ongoing: 2 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 6,
    name: "Grace Eze",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" }
  }
];


// STEP 1 - Profile Cards
console.log("\n STEP 1: PROFILE CARDS");

// destructuring the dev object straight in the parameter
// so i dont have to keep writing dev.name, dev.track etc
const buildProfileCard = ({ name, track, skills, projects, isAvailable, mentor }) => {

  const status = isAvailable ? "✅ Available" : "❌ Unavailable";

  // mentor can be null for some devs so optional chaining saves us from crashing
  const mentorName = mentor?.name ?? "No mentor assigned";
  const mentorSpecialty = mentor?.specialty ?? "N/A";

  // some devs have no skills yet so handle that case
  const skillsList = skills.length > 0 ? skills.join(", ") : "No skills listed yet";

  return `
┌─────────────────────────────────────────┐
│  👤 ${name.padEnd(37)}│
│  🎯 Track    : ${track.padEnd(26)}│
│  ${status.padEnd(42)}│
│  🛠  Skills   : ${skillsList.padEnd(26)}│
│  📁 Completed: ${String(projects.completed).padEnd(26)}│
│  🔄 Ongoing  : ${String(projects.ongoing).padEnd(26)}│
│  🧑‍🏫 Mentor   : ${mentorName.padEnd(26)}│
│  📚 Specialty: ${mentorSpecialty.padEnd(26)}│
└─────────────────────────────────────────┘`;
};

// run buildProfileCard on every developer and print each one
developers.map(buildProfileCard).forEach(card => console.log(card));


// STEP 2 - Unique Skills Pool
console.log("\n STEP 2: UNIQUE SKILLS POOL");

// flatMap flattens all the skills arrays into one big array
// wrapping in Set removes duplicates automatically
// then spread it back into an array so we can sort it
const uniqueSkillsPool = [...new Set(developers.flatMap(dev => dev.skills))].sort();

console.log(`\n🧰 ${uniqueSkillsPool.length} unique skills found across the cohort:`);
console.log(`   ${uniqueSkillsPool.join(" · ")}`);


// STEP 3 - Track Summary
console.log("\n STEP 3: TRACK SUMMARY");

// first grab all the track names without duplicates
const tracks = [...new Set(developers.map(dev => dev.track))];

const trackSummaries = tracks.map(track => {
  const trackDevs = developers.filter(dev => dev.track === track);

  // reduce to add up available devs and completed projects for this track
  const totals = trackDevs.reduce((acc, dev) => {
    return {
      available: acc.available + (dev.isAvailable ? 1 : 0),
      completed: acc.completed + dev.projects.completed
    };
  }, { available: 0, completed: 0 });

  return {
    track,
    total: trackDevs.length,
    available: totals.available,
    completed: totals.completed
  };
});

trackSummaries.forEach(({ track, total, available, completed }) => {
  console.log(`
  📌 Track      : ${track}
     Developers : ${total}
     Available  : ${available}
     Completed  : ${completed} projects`);
});


// STEP 4 - Add a New Developer
console.log("\n STEP 4: ADD A NEW DEVELOPER");

const newDev = {
  id: 7,
  name: "Kofi Mensah",
  track: "Backend",
  skills: ["Go", "Docker", "Kubernetes", "PostgreSQL"],
  projects: { completed: 6, ongoing: 1 },
  isAvailable: true,
  mentor: { name: "James Udo", specialty: "System Design" }
};

// spread the existing array then add the new dev at the end
// this way the original developers array stays untouched
const addDeveloper = (devs, dev) => [...devs, dev];

const updatedDevelopers = addDeveloper(developers, newDev);

console.log(`\n  Before: ${developers.length} developers`);
console.log(`  After : ${updatedDevelopers.length} developers`);
console.log(`  Added : ${newDev.name} — ${newDev.track} track (ID ${newDev.id})`);


// STEP 5 - Update a Developer
console.log("\n STEP 5: UPDATE A DEVELOPER");

// map through and when we hit the right id, spread the old data
// then spread the updates on top — new values overwrite old ones
const updateDeveloper = (devs, id, updates) => {
  return devs.map(dev => {
    if (dev.id !== id) return dev;

    return {
      ...dev,
      ...updates,
      // skills need special handling so we merge both arrays instead of replacing
      skills: [...dev.skills, ...(updates.skills ?? [])]
    };
  });
};

// updating Emeka - adding new skills and marking him unavailable
const emekaChanges = {
  skills: ["React Native", "Firebase"],
  isAvailable: false
};

const devsAfterUpdate = updateDeveloper(developers, 4, emekaChanges);
const emeka = devsAfterUpdate.find(dev => dev.id === 4);

console.log(`
  Developer : ${emeka.name}
  Skills    : ${emeka.skills.join(", ")}
  Available : ${emeka.isAvailable ? "✅ Yes" : "❌ No"}`);


// STEP 6 - Mentor Workload
console.log("\n STEP 6: MENTOR WORKLOAD");

// build an object where each key is a mentor name and the value is how many devs they have
const mentorWorkload = developers.reduce((acc, dev) => {
  // optional chaining handles null mentors, nullish coalescing labels them "Unassigned"
  const mentor = dev.mentor?.name ?? "Unassigned";
  acc[mentor] = (acc[mentor] ?? 0) + 1;
  return acc;
}, {});

console.log("\n  🧑‍🏫 Mentor Workload:");
Object.entries(mentorWorkload).forEach(([mentor, count]) => {
  console.log(`     ${mentor.padEnd(22)}: ${count} developer${count > 1 ? "s" : ""}`);
});


// STEP 7 - Experience Ranking
console.log("\n STEP 7: EXPERIENCE RANKING");

const medals = ["🥇", "🥈", "🥉"];

// spread first so we dont sort the original array in place
const ranked = [...developers]
  .sort(({ projects: a }, { projects: b }) => {
    // rank by total projects (completed + ongoing)
    return (b.completed + b.ongoing) - (a.completed + a.ongoing);
  })
  .map(({ name, track, projects }, i) => {
    const total = projects.completed + projects.ongoing;
    const medal = medals[i] ?? "  ";
    const position = String(i + 1).padStart(2, " ");
    return `  ${medal} #${position}  ${name.padEnd(18)} | ${track.padEnd(10)} | ✅ ${projects.completed} done  🔄 ${projects.ongoing} ongoing  (${total} total)`;
  });

console.log("\n  🏆 Developer Experience Ranking:");
console.log("  " + "─".repeat(72));
ranked.forEach(row => console.log(row));
console.log("  " + "─".repeat(72));

console.log("\n✅ All steps completed successfully.\n");