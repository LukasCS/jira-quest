// Written by tools/record-run.mjs. Recorded test run: the app's own trigger and resolver code (src/service.js) against a mocked Jira API, with an invented project, tickets and people. Not a run on a real Jira site (not done yet).
window.QUEST_RUN = {
 "label": "Recorded test run: the app's own trigger and resolver code (src/service.js) against a mocked Jira API, with an invented project, tickets and people. Not a run on a real Jira site (not done yet).",
 "recordedAt": "2026-12-16T17:41:37.752Z",
 "node": "v22.23.5",
 "wallMs": 5.4,
 "totals": {
  "steps": 20,
  "events": 18,
  "apiCalls": 56,
  "storageWrites": 15,
  "xpAwarded": 1256,
  "xpRevoked": 90,
  "achievements": 8,
  "levelUps": 5
 },
 "steps": [
  {
   "label": "Board opened at the start of the sprint",
   "key": null,
   "effects": [],
   "calls": [
    "POST /rest/api/3/search/jql"
   ],
   "writes": 0,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-2",
     "quest": "Complete: Pick a seat on a floor map",
     "kind": "quest",
     "xp": 150,
     "rank": "S",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-3",
     "quest": "Slay: Bookings vanish after midnight",
     "kind": "monster",
     "xp": 220,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-4",
     "quest": "Finish: Add seat photos to the catalogue",
     "kind": "errand",
     "xp": 40,
     "rank": "C",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-5",
     "quest": "Slay: Typo on the cancel button",
     "kind": "monster",
     "xp": 30,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [],
   "panel": null
  },
  {
   "label": "Ana starts LAMP-2",
   "key": "LAMP-2",
   "effects": [],
   "calls": [
    "GET /rest/api/3/issue/LAMP-2",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-2"
   ],
   "writes": 0,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-2",
     "quest": "Complete: Pick a seat on a floor map",
     "kind": "quest",
     "xp": 150,
     "rank": "S",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-3",
     "quest": "Slay: Bookings vanish after midnight",
     "kind": "monster",
     "xp": 220,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-4",
     "quest": "Finish: Add seat photos to the catalogue",
     "kind": "errand",
     "xp": 40,
     "rank": "C",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-5",
     "quest": "Slay: Typo on the cancel button",
     "kind": "monster",
     "xp": 30,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [],
   "panel": {
    "key": "LAMP-2",
    "quest": "Complete: Pick a seat on a floor map",
    "xp": 150,
    "rank": "S",
    "paid": false
   }
  },
  {
   "label": "Dana closes LAMP-5",
   "key": "LAMP-5",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-5",
     "accountId": "p-dana",
     "name": "Dana R.",
     "xp": 30,
     "quest": "Slay: Typo on the cancel button",
     "rank": "C"
    },
    {
     "type": "achievement",
     "accountId": "p-dana",
     "name": "Dana R.",
     "achievement": "first-blood",
     "title": "First Blood"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-5",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-5"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-2",
     "quest": "Complete: Pick a seat on a floor map",
     "kind": "quest",
     "xp": 150,
     "rank": "S",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-3",
     "quest": "Slay: Bookings vanish after midnight",
     "kind": "monster",
     "xp": 220,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-4",
     "quest": "Finish: Add seat photos to the catalogue",
     "kind": "errand",
     "xp": 40,
     "rank": "C",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Dana R.",
     "xp": 30,
     "level": 1,
     "into": 30,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-5",
    "quest": "Slay: Typo on the cancel button",
    "xp": 30,
    "rank": "C",
    "paid": true
   }
  },
  {
   "label": "Bram closes LAMP-3",
   "key": "LAMP-3",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-3",
     "accountId": "p-bram",
     "name": "Bram V.",
     "xp": 220,
     "quest": "Slay: Bookings vanish after midnight",
     "rank": "S"
    },
    {
     "type": "level-up",
     "accountId": "p-bram",
     "name": "Bram V.",
     "level": 2
    },
    {
     "type": "achievement",
     "accountId": "p-bram",
     "name": "Bram V.",
     "achievement": "first-blood",
     "title": "First Blood"
    },
    {
     "type": "achievement",
     "accountId": "p-bram",
     "name": "Bram V.",
     "achievement": "dragon-slayer",
     "title": "Dragon Slayer"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-3",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-3"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-2",
     "quest": "Complete: Pick a seat on a floor map",
     "kind": "quest",
     "xp": 150,
     "rank": "S",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-4",
     "quest": "Finish: Add seat photos to the catalogue",
     "kind": "errand",
     "xp": 40,
     "rank": "C",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 30,
     "level": 1,
     "into": 30,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-3",
    "quest": "Slay: Bookings vanish after midnight",
    "xp": 220,
    "rank": "S",
    "paid": true
   }
  },
  {
   "label": "Chidi closes LAMP-4",
   "key": "LAMP-4",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-4",
     "accountId": "p-chidi",
     "name": "Chidi N.",
     "xp": 40,
     "quest": "Finish: Add seat photos to the catalogue",
     "rank": "C"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-4",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-4"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-2",
     "quest": "Complete: Pick a seat on a floor map",
     "kind": "quest",
     "xp": 150,
     "rank": "S",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    },
    {
     "name": "Dana R.",
     "xp": 30,
     "level": 1,
     "into": 30,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-4",
    "quest": "Finish: Add seat photos to the catalogue",
    "xp": 40,
    "rank": "C",
    "paid": true
   }
  },
  {
   "label": "Ana closes LAMP-2",
   "key": "LAMP-2",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-2",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "xp": 150,
     "quest": "Complete: Pick a seat on a floor map",
     "rank": "S"
    },
    {
     "type": "level-up",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "level": 2
    },
    {
     "type": "achievement",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "achievement": "questor",
     "title": "Questor"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-2",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-2"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-7",
     "quest": "Help with: Write the reminder text",
     "kind": "side",
     "xp": 20,
     "rank": "D",
     "who": "Dana R."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    },
    {
     "name": "Dana R.",
     "xp": 30,
     "level": 1,
     "into": 30,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-2",
    "quest": "Complete: Pick a seat on a floor map",
    "xp": 150,
    "rank": "S",
    "paid": true
   }
  },
  {
   "label": "Dana closes LAMP-7",
   "key": "LAMP-7",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-7",
     "accountId": "p-dana",
     "name": "Dana R.",
     "xp": 20,
     "quest": "Help with: Write the reminder text",
     "rank": "D"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-7",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-7"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    }
   ],
   "panel": {
    "key": "LAMP-7",
    "quest": "Help with: Write the reminder text",
    "xp": 20,
    "rank": "D",
    "paid": true
   }
  },
  {
   "label": "Same event delivered twice: LAMP-7 again",
   "key": "LAMP-7",
   "effects": [],
   "calls": [
    "GET /rest/api/3/issue/LAMP-7",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-7"
   ],
   "writes": 0,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    }
   ],
   "panel": {
    "key": "LAMP-7",
    "quest": "Help with: Write the reminder text",
    "xp": 20,
    "rank": "D",
    "paid": true
   }
  },
  {
   "label": "Ana closes LAMP-8",
   "key": "LAMP-8",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-8",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "xp": 90,
     "quest": "Slay: Map does not load on small screens",
     "rank": "B"
    },
    {
     "type": "achievement",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "achievement": "first-blood",
     "title": "First Blood"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-8",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-8"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood"
     ]
    },
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    }
   ],
   "panel": {
    "key": "LAMP-8",
    "quest": "Slay: Map does not load on small screens",
    "xp": 90,
    "rank": "B",
    "paid": true
   }
  },
  {
   "label": "LAMP-8 is reopened (the map still fails on one phone)",
   "key": "LAMP-8",
   "effects": [
    {
     "type": "xp-revoked",
     "key": "LAMP-8",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "xp": 90
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-8",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-8"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-9",
     "quest": "Finish: Rename the staging database",
     "kind": "errand",
     "xp": 23,
     "rank": "D",
     "who": "Bram V."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 1,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor",
      "first-blood"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    }
   ],
   "panel": {
    "key": "LAMP-8",
    "quest": "Slay: Map does not load on small screens",
    "xp": 90,
    "rank": "B",
    "paid": false
   }
  },
  {
   "label": "Bram closes LAMP-9",
   "key": "LAMP-9",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-9",
     "accountId": "p-bram",
     "name": "Bram V.",
     "xp": 23,
     "quest": "Finish: Rename the staging database",
     "rank": "D"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-9",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-9"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-6",
     "quest": "Complete: Email a reminder the day before",
     "kind": "quest",
     "xp": 80,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 243,
     "level": 2,
     "into": 143,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor",
      "first-blood"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 40,
     "level": 1,
     "into": 40,
     "needed": 100,
     "heroClass": "Artisan",
     "quests": 1,
     "achievements": []
    }
   ],
   "panel": {
    "key": "LAMP-9",
    "quest": "Finish: Rename the staging database",
    "xp": 23,
    "rank": "D",
    "paid": true
   }
  },
  {
   "label": "Chidi closes LAMP-6",
   "key": "LAMP-6",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-6",
     "accountId": "p-chidi",
     "name": "Chidi N.",
     "xp": 80,
     "quest": "Complete: Email a reminder the day before",
     "rank": "B"
    },
    {
     "type": "level-up",
     "accountId": "p-chidi",
     "name": "Chidi N.",
     "level": 2
    },
    {
     "type": "achievement",
     "accountId": "p-chidi",
     "name": "Chidi N.",
     "achievement": "questor",
     "title": "Questor"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-6",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-6"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-8",
     "quest": "Slay: Map does not load on small screens",
     "kind": "monster",
     "xp": 90,
     "rank": "B",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 243,
     "level": 2,
     "into": 143,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 150,
     "level": 2,
     "into": 50,
     "needed": 200,
     "heroClass": "Storyteller",
     "quests": 1,
     "achievements": [
      "questor",
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 120,
     "level": 2,
     "into": 20,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-6",
    "quest": "Complete: Email a reminder the day before",
    "xp": 80,
    "rank": "B",
    "paid": true
   }
  },
  {
   "label": "Ana closes LAMP-8 again",
   "key": "LAMP-8",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-8",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "xp": 90,
     "quest": "Slay: Map does not load on small screens",
     "rank": "B"
    },
    {
     "type": "achievement",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "achievement": "comeback",
     "title": "Comeback"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-8",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-8"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 243,
     "level": 2,
     "into": 143,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 120,
     "level": 2,
     "into": 20,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-8",
    "quest": "Slay: Map does not load on small screens",
    "xp": 90,
    "rank": "B",
    "paid": true
   }
  },
  {
   "label": "Dana picks up the unassigned LAMP-14",
   "key": "LAMP-14",
   "effects": [],
   "calls": [
    "GET /rest/api/3/issue/LAMP-14",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-14"
   ],
   "writes": 0,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-10",
     "quest": "Complete: Wait list when the room is full",
     "kind": "quest",
     "xp": 260,
     "rank": "S",
     "who": "Bram V."
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": "Dana R."
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 243,
     "level": 2,
     "into": 143,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "first-blood",
      "dragon-slayer"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 120,
     "level": 2,
     "into": 20,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-14",
    "quest": "Slay: Double charge on retry",
    "xp": 120,
    "rank": "A",
    "paid": false
   }
  },
  {
   "label": "Bram closes LAMP-10",
   "key": "LAMP-10",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-10",
     "accountId": "p-bram",
     "name": "Bram V.",
     "xp": 260,
     "quest": "Complete: Wait list when the room is full",
     "rank": "S"
    },
    {
     "type": "level-up",
     "accountId": "p-bram",
     "name": "Bram V.",
     "level": 3
    },
    {
     "type": "achievement",
     "accountId": "p-bram",
     "name": "Bram V.",
     "achievement": "questor",
     "title": "Questor"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-10",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-10"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-11",
     "quest": "Slay: Time zone shown wrong in receipts",
     "kind": "monster",
     "xp": 50,
     "rank": "C",
     "who": "Dana R."
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": "Dana R."
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 120,
     "level": 2,
     "into": 20,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 50,
     "level": 1,
     "into": 50,
     "needed": 100,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-10",
    "quest": "Complete: Wait list when the room is full",
    "xp": 260,
    "rank": "S",
    "paid": true
   }
  },
  {
   "label": "Dana closes LAMP-11",
   "key": "LAMP-11",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-11",
     "accountId": "p-dana",
     "name": "Dana R.",
     "xp": 50,
     "quest": "Slay: Time zone shown wrong in receipts",
     "rank": "C"
    },
    {
     "type": "level-up",
     "accountId": "p-dana",
     "name": "Dana R.",
     "level": 2
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-11",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-11"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-12",
     "quest": "Finish: Load test the booking endpoint",
     "kind": "errand",
     "xp": 75,
     "rank": "B",
     "who": "Chidi N."
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": "Dana R."
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 120,
     "level": 2,
     "into": 20,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 2,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 100,
     "level": 2,
     "into": 0,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-11",
    "quest": "Slay: Time zone shown wrong in receipts",
    "xp": 50,
    "rank": "C",
    "paid": true
   }
  },
  {
   "label": "Chidi closes LAMP-12",
   "key": "LAMP-12",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-12",
     "accountId": "p-chidi",
     "name": "Chidi N.",
     "xp": 75,
     "quest": "Finish: Load test the booking endpoint",
     "rank": "B"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-12",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-12"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-13",
     "quest": "Help with: Screenshot for the help page",
     "kind": "side",
     "xp": 8,
     "rank": "D",
     "who": "Ana Q."
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": "Dana R."
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 240,
     "level": 2,
     "into": 140,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 2,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 195,
     "level": 2,
     "into": 95,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 100,
     "level": 2,
     "into": 0,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-12",
    "quest": "Finish: Load test the booking endpoint",
    "xp": 75,
    "rank": "B",
    "paid": true
   }
  },
  {
   "label": "Ana closes LAMP-13 (no story points, low priority)",
   "key": "LAMP-13",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-13",
     "accountId": "p-ana",
     "name": "Ana Q.",
     "xp": 8,
     "quest": "Help with: Screenshot for the help page",
     "rank": "D"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-13",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-13"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    },
    {
     "key": "LAMP-14",
     "quest": "Slay: Double charge on retry",
     "kind": "monster",
     "xp": 120,
     "rank": "A",
     "who": "Dana R."
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 248,
     "level": 2,
     "into": 148,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 195,
     "level": 2,
     "into": 95,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "questor"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 100,
     "level": 2,
     "into": 0,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "first-blood"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-13",
    "quest": "Help with: Screenshot for the help page",
    "xp": 8,
    "rank": "D",
    "paid": true
   }
  },
  {
   "label": "Dana closes LAMP-14",
   "key": "LAMP-14",
   "effects": [
    {
     "type": "xp",
     "key": "LAMP-14",
     "accountId": "p-dana",
     "name": "Dana R.",
     "xp": 120,
     "quest": "Slay: Double charge on retry",
     "rank": "A"
    }
   ],
   "calls": [
    "GET /rest/api/3/issue/LAMP-14",
    "POST /rest/api/3/search/jql",
    "GET /rest/api/3/issue/LAMP-14"
   ],
   "writes": 1,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 248,
     "level": 2,
     "into": 148,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 4,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 195,
     "level": 2,
     "into": 95,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "questor"
     ]
    }
   ],
   "panel": {
    "key": "LAMP-14",
    "quest": "Slay: Double charge on retry",
    "xp": 120,
    "rank": "A",
    "paid": true
   }
  },
  {
   "label": "Board opened at the end of the sprint",
   "key": null,
   "effects": [],
   "calls": [
    "POST /rest/api/3/search/jql"
   ],
   "writes": 0,
   "quests": [
    {
     "key": "LAMP-1",
     "quest": "Campaign: Online booking for the reading room",
     "kind": "campaign",
     "xp": 0,
     "rank": "-",
     "who": null
    }
   ],
   "heroes": [
    {
     "name": "Bram V.",
     "xp": 503,
     "level": 3,
     "into": 203,
     "needed": 300,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "first-blood",
      "dragon-slayer",
      "questor"
     ]
    },
    {
     "name": "Ana Q.",
     "xp": 248,
     "level": 2,
     "into": 148,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 3,
     "achievements": [
      "questor",
      "first-blood",
      "comeback"
     ]
    },
    {
     "name": "Dana R.",
     "xp": 220,
     "level": 2,
     "into": 120,
     "needed": 200,
     "heroClass": "Bug Hunter",
     "quests": 4,
     "achievements": [
      "first-blood"
     ]
    },
    {
     "name": "Chidi N.",
     "xp": 195,
     "level": 2,
     "into": 95,
     "needed": 200,
     "heroClass": "Artisan",
     "quests": 3,
     "achievements": [
      "questor"
     ]
    }
   ],
   "panel": null
  }
 ]
};
