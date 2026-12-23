/* Ballet Practice: the skill library. ONE editable data file; no code changes needed to add or fix a skill.
 *
 * Sourced content from docs/skills-batch-1.json and -2.json merged on December 18, 2026 (Vaganova first, Cecchetti
 * second). Skills still marked placeholder (warm-up, greeting, reverence, strength and stretch, the combination slot)
 * and drafts are hidden unless a grown-up turns on Preview. Do not edit cue text here: it is sourced and checked.
 * Levels carry their own readinessCriteria (ticked by a grown-up, together with every skill's).
 * Verified content comes from the separate content chat, in the format described in docs/CONTENT-FORMAT.md.
 * Check this file after any edit with:  node tools/check-content.js
 *
 * A skill is live only when status is "live", placeholder is false, and it has two or more sources with
 * "accepted": true (marked Yes in docs/SOURCE-CHECKLIST.md). Otherwise it is a draft and the app hides it
 * unless a grown-up turns on Preview.
 */
window.BALLET_CONTENT = {
  "version": "1.0.0-batches-1-2",
  "levels": [
    {
      "id": "foundation",
      "name": "Foundation",
      "description": "The steps he learned last year, practised with careful placement.",
      "readinessCriteria": [
        "Correct leg alignment, his school's standard for moving up: knees over the feet in plié and tendu, straight working and supporting legs, turnout from the hips.",
        "Keeps his placement (arms, ribs, hips) from the first count to the last."
      ]
    },
    {
      "id": "level2",
      "name": "Level 2",
      "description": "Placeholder description: what he is learning this year.",
      "readinessCriteria": [
        "Placeholder level criterion 1 for Level 2 (e.g. the school's leg-alignment standard, once known)."
      ]
    }
  ],
  "safety": {
    "stopIfHurts": "If anything hurts, stop and tell a grown-up. Never dance through pain.",
    "sources": [
      {
        "name": "Boston Children's Hospital (sports medicine: warm up, speak up about pain)",
        "accepted": true
      },
      {
        "name": "AOSSM (don't dance through pain, don't push too fast)",
        "accepted": true
      }
    ],
    "setupCheck": [
      {
        "id": "floor",
        "text": "The floor is safe to dance on: not slippery, and nothing to trip over."
      },
      {
        "id": "space",
        "text": "There is clear space all round: arms and legs can stretch out in every direction without touching anything."
      },
      {
        "id": "barre",
        "text": "The barre (or chair back) is steady: it will not tip, slide or wobble when leaned on lightly."
      }
    ],
    "note": "Placeholder wording for a grown-up to check."
  },
  "freeDance": {
    "seconds": 120,
    "bpm": 92,
    "figure": "ph-sway"
  },
  "figures": {
    "ph-still": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-bend": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 4,
          "pose": {
            "hipDrop": 0.22
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-slide": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 2,
          "pose": {
            "rFootX": 0.55
          }
        },
        {
          "c": 4,
          "pose": {
            "rFootX": 0.55
          }
        },
        {
          "c": 6,
          "pose": {}
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-arms": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 4,
          "pose": {
            "lArm": 95,
            "rArm": 95,
            "lFore": 15,
            "rFore": 15
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-rise": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 3,
          "pose": {
            "heel": 1
          }
        },
        {
          "c": 5,
          "pose": {
            "heel": 1
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-hop": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 1,
          "pose": {
            "hipDrop": 0.15
          }
        },
        {
          "c": 2,
          "pose": {
            "lift": 0.18,
            "heel": 1
          }
        },
        {
          "c": 3,
          "pose": {
            "hipDrop": 0.15
          }
        },
        {
          "c": 4,
          "pose": {}
        }
      ]
    },
    "ph-sway": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {
            "torso": -6,
            "lArm": 60,
            "rArm": 30
          }
        },
        {
          "c": 4,
          "pose": {
            "torso": 6,
            "lArm": 30,
            "rArm": 60
          }
        },
        {
          "c": 8,
          "pose": {
            "torso": -6,
            "lArm": 60,
            "rArm": 30
          }
        }
      ]
    },
    "ph-bow": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 4,
          "pose": {
            "bow": 1,
            "hipDrop": 0.08
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-leglift": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 3,
          "pose": {
            "rFootX": 0.35,
            "rFootY": 0.35,
            "hipDrop": 0.06
          }
        },
        {
          "c": 5,
          "pose": {
            "rFootX": 0.45,
            "rFootY": 0.3
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "ph-turn": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {}
        },
        {
          "c": 2,
          "pose": {
            "hipDrop": 0.12
          }
        },
        {
          "c": 3,
          "pose": {
            "heel": 1,
            "turn": 0
          }
        },
        {
          "c": 5,
          "pose": {
            "heel": 1,
            "turn": 1
          }
        },
        {
          "c": 6,
          "pose": {
            "hipDrop": 0.12
          }
        },
        {
          "c": 8,
          "pose": {}
        }
      ]
    },
    "stand-tall": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 8,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "plie-demi-grand": {
      "counts": 16,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 4,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "hipDrop": 0.12,
            "heel": 0
          }
        },
        {
          "c": 8,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 10.8,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "hipDrop": 0.12,
            "heel": 0
          }
        },
        {
          "c": 12,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "hipDrop": 0.26,
            "heel": 0.35
          }
        },
        {
          "c": 13.2,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "hipDrop": 0.12,
            "heel": 0
          }
        },
        {
          "c": 16,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "tendu-side": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 1,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.35
          }
        },
        {
          "c": 2,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.35
          }
        },
        {
          "c": 3,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 4,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        }
      ]
    },
    "changement": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 0.35,
          "pose": {
            "lift": 0.2,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 0.6,
          "pose": {
            "lift": 0.14,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1
          }
        },
        {
          "c": 0.8,
          "pose": {
            "lift": 0,
            "heel": 0.6,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 1.1,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 1.6,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 1.9,
          "pose": {
            "hipDrop": 0.02,
            "heel": 0.8,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 2,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 2.35,
          "pose": {
            "lift": 0.2,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": -0.05,
            "lFootZ": 0.05
          }
        },
        {
          "c": 2.6,
          "pose": {
            "lift": 0.14,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1
          }
        },
        {
          "c": 2.8,
          "pose": {
            "lift": 0,
            "heel": 0.6,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 3.1,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 3.6,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 3.9,
          "pose": {
            "hipDrop": 0.02,
            "heel": 0.8,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 4,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        }
      ]
    },
    "echappe": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 0.3,
          "pose": {
            "lift": 0.16,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.08,
            "rFootX": 0.08
          }
        },
        {
          "c": 0.7,
          "pose": {
            "heel": 0.6,
            "arms": "prep",
            "lFootX": -0.3,
            "rFootX": 0.3
          }
        },
        {
          "c": 1,
          "pose": {
            "hipDrop": 0.14,
            "arms": "prep",
            "lFootX": -0.3,
            "rFootX": 0.3
          }
        },
        {
          "c": 1.8,
          "pose": {
            "hipDrop": 0.14,
            "arms": "prep",
            "lFootX": -0.3,
            "rFootX": 0.3
          }
        },
        {
          "c": 2,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.25,
            "rFootX": 0.25
          }
        },
        {
          "c": 2.3,
          "pose": {
            "lift": 0.16,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.08,
            "rFootX": 0.08
          }
        },
        {
          "c": 2.7,
          "pose": {
            "heel": 0.6,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 3,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 3.4,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 3.6,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 3.9,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 4,
          "pose": {
            "lift": 0.05,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "assemble": {
      "counts": 2,
      "keys": [
        {
          "c": 0,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 0.5,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 1,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 1.3,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 1.55,
          "pose": {
            "hipDrop": 0.1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.32,
            "rFootY": 0.02
          }
        },
        {
          "c": 1.75,
          "pose": {
            "lift": 0.12,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.3,
            "rFootY": 0.12
          }
        },
        {
          "c": 1.9,
          "pose": {
            "lift": 0.15,
            "heel": 1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 2,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "glissade": {
      "counts": 2,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lift": 0.03,
            "heel": 0.8,
            "arms": "prep",
            "lFootX": -0.2,
            "rFootX": 0.25
          }
        },
        {
          "c": 0.5,
          "pose": {
            "hipDrop": 0.08,
            "arms": "prep",
            "lFootX": -0.35,
            "lFootY": 0.02,
            "rFootX": 0.08
          }
        },
        {
          "c": 1,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 1.4,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 1.7,
          "pose": {
            "hipDrop": 0.1,
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.35,
            "rFootY": 0.02
          }
        },
        {
          "c": 2,
          "pose": {
            "lift": 0.03,
            "heel": 0.8,
            "arms": "prep",
            "lFootX": -0.2,
            "rFootX": 0.25
          }
        }
      ]
    },
    "pirouette-balance": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        },
        {
          "c": 2,
          "pose": {
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        },
        {
          "c": 3,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        },
        {
          "c": 3.5,
          "pose": {
            "heel": 1,
            "arms": "first",
            "lFootX": -0.04,
            "rFootX": 0.03,
            "rFootY": 0.12,
            "rFootZ": 0.06
          }
        },
        {
          "c": 6,
          "pose": {
            "heel": 1,
            "arms": "first",
            "lFootX": -0.04,
            "rFootX": 0.03,
            "rFootY": 0.12,
            "rFootZ": 0.06
          }
        },
        {
          "c": 6.6,
          "pose": {
            "hipDrop": 0.12,
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        },
        {
          "c": 7.5,
          "pose": {
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        },
        {
          "c": 8,
          "pose": {
            "arms": "prep",
            "lFootX": -0.1,
            "rFootX": 0.1,
            "rFootZ": -0.16,
            "lFootZ": 0.1
          }
        }
      ]
    },
    "developpe-side": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 2,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.06,
            "rFootY": 0.45
          }
        },
        {
          "c": 4,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.69,
            "rFootY": 0.2
          }
        },
        {
          "c": 6,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.69,
            "rFootY": 0.2
          }
        },
        {
          "c": 7,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.45,
            "rFootY": 0.02
          }
        },
        {
          "c": 8,
          "pose": {
            "arms": "prep",
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "rond-de-jambe": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "prep"
          }
        },
        {
          "c": 1,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.14,
            "arms": "prep",
            "rFootZ": 0.38,
            "rFootY": 0.01
          }
        },
        {
          "c": 1.5,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.39,
            "arms": "prep",
            "rFootZ": 0.27,
            "rFootY": 0.01
          }
        },
        {
          "c": 2,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.5,
            "arms": "prep",
            "rFootZ": 0,
            "rFootY": 0.01
          }
        },
        {
          "c": 2.5,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.39,
            "arms": "prep",
            "rFootZ": -0.27,
            "rFootY": 0.01
          }
        },
        {
          "c": 3,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.14,
            "arms": "prep",
            "rFootZ": -0.38,
            "rFootY": 0.01
          }
        },
        {
          "c": 4,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "prep"
          }
        }
      ]
    },
    "releve": {
      "counts": 4,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        },
        {
          "c": 2,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "heel": 1
          }
        },
        {
          "c": 4,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05
          }
        }
      ]
    },
    "port-de-bras-1": {
      "counts": 8,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "prep"
          }
        },
        {
          "c": 2,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "first"
          }
        },
        {
          "c": 4,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "third"
          }
        },
        {
          "c": 6,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "second"
          }
        },
        {
          "c": 8,
          "pose": {
            "lFootX": -0.05,
            "rFootX": 0.05,
            "arms": "prep"
          }
        }
      ]
    },
    "degage-side": {
      "counts": 2,
      "keys": [
        {
          "c": 0,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 0.35,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.35
          }
        },
        {
          "c": 0.55,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.42,
            "rFootY": 0.06
          }
        },
        {
          "c": 0.95,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.42,
            "rFootY": 0.06
          }
        },
        {
          "c": 1.3,
          "pose": {
            "lFootX": -0.03,
            "lFootZ": -0.05,
            "rFootX": 0.35
          }
        },
        {
          "c": 1.7,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        },
        {
          "c": 2,
          "pose": {
            "lFootX": -0.03,
            "rFootX": 0.03,
            "rFootZ": 0.05,
            "lFootZ": -0.05
          }
        }
      ]
    }
  },
  "skills": [
    {
      "id": "ph-f1",
      "placeholder": false,
      "slot": "Posture and posted spine at the barre",
      "name": "Standing well",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Stand straight over your legs, as if you could let go of the barre at any moment.",
        "Spread your weight over the whole of each foot, not onto your big toes.",
        "Lengthen your back: your spine is the stem that holds you steady.",
        "Hips level, ribs closed and calm, shoulders over hips.",
        "Head up and eyes forward."
      ],
      "commonMistakes": [
        {
          "mistake": "Leaning towards the barre.",
          "fix": "Stand straight over your legs so you could let go of the barre and still balance."
        },
        {
          "mistake": "Weight rolling onto the big toes or the arches.",
          "fix": "Spread your weight evenly over the whole foot."
        },
        {
          "mistake": "Arching the back, with the ribs pushed forward and the bottom out.",
          "fix": "Lengthen your lower back and let your ribs close softly."
        },
        {
          "mistake": "Leaning back with the hips pushed forward.",
          "fix": "Stack your shoulders over your hips and your hips over your feet."
        }
      ],
      "bodyCheckpoints": [
        "Seen from the side, one straight vertical line through the head, spine and supporting leg (Vaganova, figure 8).",
        "Hips level, seen from the front.",
        "Weight over the whole foot; head upright, eyes forward."
      ],
      "selfChecks": [
        "Could you have let go of the barre?",
        "Was your weight on the whole of each foot?",
        "Did your back stay long, with your ribs closed?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "Hold and breathe."
      },
      "figure": "stand-tall",
      "demoRef": null,
      "readinessCriteria": [
        "Holds an upright, level stance through a whole barre exercise without reminders."
      ],
      "checks": [
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "works in tests"
        },
        {
          "measure": "arm-height-evenness",
          "view": "front",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), pp. 48–51 (Stability: aplomb, figure 8) and pp. 46–48 (turn-out)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. A correctly set body is the foundation of every step; stand straight on the leg so the hand could leave the barre; do not incline towards the barre; weight over the whole foot, not the big toe; the spine is the stem of aplomb, felt through the back and waist muscles. Figure 8 shows correct (vertical line) and incorrect body positions. Turn-out comes from the upper leg at the hip."
        },
        {
          "name": "School of American Ballet, Suki Says Part 4: Pliés (from Suki Schorer on Balanchine Technique)",
          "url": "https://sab.org/scenes/suki-says-part-4-plies",
          "accepted": true,
          "note": "Back straight, shoulders over hips over feet; hips not tilted; head upright, eyes forward; weight not rolled in or out."
        },
        {
          "name": "Kansas City Ballet School, Curriculum 2025-26, Levels 1 and 2",
          "url": "https://kcballet.org/wp-content/uploads/2025/09/KCBS-Curriculum-25-26.pdf",
          "accepted": true,
          "note": "Straight, posted spine; correct posture throughout barre; avoid rolling in the arches and gripping the toes."
        },
        {
          "name": "His ballet school: December 2026 report card and the school's reply of December 16, 2026 (private)",
          "url": "",
          "accepted": true,
          "note": "Pelvic alignment by lengthening the lumbar spine; placement of arms, ribs and hips; check pelvis, shoulders and knees; lifted ankle bone, not rolling in the arches."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 27 (IX The study of the body)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Body poised erect and perpendicular on the legs; chest open, waist in; common faults: pushing the waist forward with the chest, and sticking the bottom out; shoulders low and open; body quiet, firm and free from jerks."
        }
      ]
    },
    {
      "id": "ph-f2",
      "placeholder": false,
      "slot": "Demi-plié and grand plié",
      "name": "Pliés",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Keep your weight even on both feet.",
        "Bend your knees out over your toes, turning out from the tops of your legs.",
        "Keep your heels down in the demi-plié.",
        "Stay tall: no leaning forward and no bottom sticking out.",
        "Don't stop at the bottom: go straight back up, taking as long to rise as to bend.",
        "In grand plié, keep your heels down as long as you can, lift them softly, and lower them as soon as you start to rise. In second position, they stay down."
      ],
      "commonMistakes": [
        {
          "mistake": "Knees falling inside the toes.",
          "fix": "Open your knees in the direction of your toes, turning out from the tops of your legs. If they still fall in, turn your feet out a little less."
        },
        {
          "mistake": "Sitting at the bottom of the plié.",
          "fix": "As soon as you reach the bottom, start to rise."
        },
        {
          "mistake": "Bottom sticking out or leaning forward (especially in second).",
          "fix": "Keep your back straight and go straight down and up."
        },
        {
          "mistake": "Heels jerking up or staying up in grand plié.",
          "fix": "Let them lift softly only when you must, and put them down again straight away."
        },
        {
          "mistake": "Heels lifting in the demi-plié.",
          "fix": "Bend only as far as your heels can stay on the floor."
        },
        {
          "mistake": "Rushing down or up.",
          "fix": "Bending and rising take the same time, smooth and gradual."
        },
        {
          "mistake": "Rolling onto the big-toe side of the foot.",
          "fix": "Keep your weight across the whole foot, little-toe side down too."
        },
        {
          "mistake": "Forcing the feet further out than your hips allow.",
          "fix": "Turn out only as far as you can hold from the top of the legs; less is better than too much."
        }
      ],
      "bodyCheckpoints": [
        "Bottom of the demi-plié: knees over the toes, heels down, back upright, weight even on both feet.",
        "Grand plié (first and fifth): back upright as in Vaganova's correct barre drawing; heels lift softly only near the bottom and return early.",
        "Grand plié in second: heels stay on the floor; feet about one foot-length apart; bottom does not stick out.",
        "Standing between pliés: both legs straight."
      ],
      "selfChecks": [
        "Did your knees stay over your toes?",
        "Did your heels stay down in the demi-plié?",
        "Did you keep moving, with no stop at the bottom?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 16,
        "note": "Slow and controlled: down and up take the same time, with no stop at the bottom. Demi-plié 4 counts down and 4 up, then grand plié 4 down and 4 up."
      },
      "figure": "plie-demi-grand",
      "demoRef": null,
      "readinessCriteria": [
        "Knees track over the toes in every plié, on both sides (his school's leg-alignment standard).",
        "Heels stay down in demi-plié, and the back stays upright throughout.",
        "Moves continuously, with no stops, in time with the count."
      ],
      "checks": [
        {
          "measure": "plie-count-and-tempo",
          "view": "front",
          "status": "works in tests"
        },
        {
          "measure": "left-right-evenness",
          "view": "front",
          "status": "works in tests"
        },
        {
          "measure": "near-leg-depth-consistency",
          "view": "side",
          "status": "works in tests"
        },
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "works in tests"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), pp. 38–42 (Plié, figures 3–5)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Demi-plié mastered before grand plié; weight equal on both feet; heel stays down in demi-plié; knees open in the direction of the toes, turned out from hip to knee; grand plié heels down as long as possible, lifted softly, never kept up, lowered without delay; second position heels stay down, feet one foot apart, buttocks must not protrude; no pause at the bottom; descent as long as ascent; too many pliés is harmful; a pupil whose feet hurt in plié should stop for now and return gradually. Figure 3 shows the correct (upright) and incorrect (leaning, bottom out) grand plié at the barre."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), pp. 36–41 (Pliés in the five positions; notes and observations)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Heels stay on the ground as long as possible; knees at least half-bent before the heels rise, and never higher than demi-pointe; in 2nd the heels never rise; knees bend in line with the toes; rise at exactly the same speed as you descend; bend and straighten gradually, without jerks. Six faults: rising onto demi-pointe before bending; heels too high; turning the toes out too far ('better to err on the side of too little'); rolling onto the big-toe side of the foot so the pupil falls forward; straightening faster than bending; straightening on demi-pointe then lowering the heels. In 2nd and 4th the weight is exactly centred between the feet; in 4th the back knee moves straight down, not forward. Arms soft and rounded."
        },
        {
          "name": "School of American Ballet, Suki Says Part 4: Pliés (from Suki Schorer on Balanchine Technique)",
          "url": "https://sab.org/scenes/suki-says-part-4-plies",
          "accepted": true,
          "note": "Knees in line with or over the toes; back straight; lift to go down; no pause; children keep heels down in demi-plié; grand plié about two seconds down and two up; grand plié in fourth rarely given (stresses the knees), so not used here."
        },
        {
          "name": "Kansas City Ballet School, Curriculum 2025-26, Levels 1 and 2",
          "url": "https://kcballet.org/wp-content/uploads/2025/09/KCBS-Curriculum-25-26.pdf",
          "accepted": true,
          "note": "Pliés even and continuous; posture held; turnout not forced; avoid rolling in the arches."
        },
        {
          "name": "His ballet school: reply of December 16, 2026 and December 2026 report card (private)",
          "url": "",
          "accepted": true,
          "note": "Leg alignment: knees over the feet in plié, turnout from the hips. Teacher: slow, controlled pliés."
        }
      ],
      "safety": [
        "If his feet, ankles or the backs of his heels hurt during pliés, he stops pliés for today and the grown-up is told; return to them later, gradually (Vaganova).",
        "Keep the number of pliés modest: Vaganova warns that too many at once is harmful."
      ]
    },
    {
      "id": "ph-f3",
      "placeholder": false,
      "slot": "Battement tendu (front and side)",
      "name": "Tendus",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1",
        "ph-f2"
      ],
      "cues": [
        "All your weight on the standing leg; the working leg is free.",
        "Keep both legs straight, the one you stand on and the one that moves.",
        "To the front, the heel leads the foot out, then the toes finish the point.",
        "Keep your toes on the floor until your foot is fully pointed.",
        "To the side, slide straight out in line with your standing leg.",
        "Coming home, keep your heel turned out so you close neatly in your position.",
        "Shoulders square, back straight, free arm open in second.",
        "Close all the way into fifth, not halfway."
      ],
      "commonMistakes": [
        {
          "mistake": "Lifting the foot off the floor before it is fully pointed.",
          "fix": "Slide the whole way out with the toes on the floor, then point."
        },
        {
          "mistake": "Bending the standing knee, or the working knee as the foot comes back.",
          "fix": "Keep both legs pulled up and straight the whole time."
        },
        {
          "mistake": "The foot wandering or zig-zagging instead of going straight to the front or side.",
          "fix": "Turn the whole leg out from the top, and slide in a straight line."
        },
        {
          "mistake": "Sickling the foot (ankle bending in) or gripping the toes.",
          "fix": "Point straight through the middle of your foot and keep your toes long."
        },
        {
          "mistake": "Shoulders or hips twisting as the leg goes out.",
          "fix": "Keep your shoulders square and let only your leg move."
        }
      ],
      "bodyCheckpoints": [
        "Both knees straight throughout; weight wholly on the standing leg.",
        "Front: heel turned forward as the foot goes out; toes stay on the floor until fully pointed.",
        "Side: the working foot continues the straight line of the turned-out standing leg.",
        "Free arm open in second; shoulders square, hips level, back straight (Vaganova, figure 9)."
      ],
      "selfChecks": [
        "Did both legs stay straight?",
        "Was your foot fully pointed at the end?",
        "Did your shoulders stay still and square?"
      ],
      "tempo": {
        "bpm": 80,
        "counts": 4,
        "note": "Out on 1, hold the point on 2, close on 3, hold the position on 4. Even, like a clock."
      },
      "figure": "tendu-side",
      "demoRef": null,
      "readinessCriteria": [
        "Both legs stay straight in every tendu, front and side (his school's leg-alignment standard).",
        "Foot pointed fully without sickling or gripping, and closes neatly."
      ],
      "checks": [
        {
          "measure": "tendu-checks",
          "view": "side",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), pp. 51–55 (Battements tendus, figure 9)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. The foundation of the whole technique; begin from 1st position, then 5th; free arm in 2nd; all weight on the supporting leg; foot glides out without lifting the toe, begun by the whole foot with the heel turned out so it feels heel-led, then continued by the toes; lifting the foot before full point is a fault; legs fully turned out; heel turned out on the return for a clean 5th; to the side the foot continues the line of the supporting leg; whole-leg turn-out avoids zig-zags; when carrying the foot back the knee stays straight and turned out."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), pp. 45–46 (Battements tendus)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Knees kept straight; foot slides out to pointe tendue, instep forced well outwards; on the way out and back the heels are pressed together and forced well outwards; the foot always returns completely to 5th, not halfway as in 3rd. Agrees with Vaganova on straight knees, heels turned out and a full 5th closure. Cecchetti places the accent on the extended position; Vaganova does not set one for tendu simple, so the app gives no accent cue."
        },
        {
          "name": "School of American Ballet, Suki Says Part 5: Battement Tendu (from Suki Schorer on Balanchine Technique)",
          "url": "https://sab.org/scenes/suki-says-part-5-tendus/",
          "accepted": true,
          "note": "Point the foot fully; touch the floor lightly; keep turnout; shoulders square, back straight; foot neither sickled nor winged; stop cleanly in fifth; even tempo. Not used (Balanchine-specific): weight over the ball of the standing foot, exact toe placement."
        },
        {
          "name": "Kansas City Ballet School, Curriculum 2025-26, Level 2",
          "url": "https://kcballet.org/wp-content/uploads/2025/09/KCBS-Curriculum-25-26.pdf",
          "accepted": true,
          "note": "Tendus with even timing; weight transfer through straight legs; foot articulation; close through first into fifth; avoid twisting the ankles or gripping the toes; turnout not forced."
        },
        {
          "name": "His ballet school: reply of December 16, 2026 (private)",
          "url": "",
          "accepted": true,
          "note": "Leg alignment: knees over the feet in tendu, straight working and supporting legs, turnout from the hips."
        }
      ]
    },
    {
      "id": "ph-f4",
      "placeholder": false,
      "slot": "Dégagé à la seconde",
      "name": "Dégagés",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3"
      ],
      "cues": [
        "It starts exactly like a tendu: slide the foot out along the floor to a point.",
        "Then let it brush a little further, so it leaves the floor, toes pointed downwards.",
        "Keep it low; your teacher will tell you how high.",
        "Keep both legs straight and your body upright.",
        "Close all the way into fifth every time, not halfway; front, then back.",
        "Keep the working leg turned out and your hip down."
      ],
      "commonMistakes": [
        {
          "mistake": "Throwing the leg too high and lifting the hip.",
          "fix": "Keep it low and keep your hip level."
        },
        {
          "mistake": "Skipping the slide along the floor.",
          "fix": "Brush through the floor first, as in a tendu, then let it leave the floor."
        },
        {
          "mistake": "Closing halfway, in third.",
          "fix": "Close right into fifth every time."
        },
        {
          "mistake": "Bent knees.",
          "fix": "Keep both legs straight throughout."
        }
      ],
      "bodyCheckpoints": [
        "Working foot leaves the floor only after sliding out to full point.",
        "Working leg low; hips level; body erect.",
        "Full closure into fifth, alternating front and back."
      ],
      "selfChecks": [
        "Did your foot slide along the floor before it lifted?",
        "Did your hip stay down?",
        "Did you close neatly each time?"
      ],
      "tempo": {
        "bpm": 88,
        "counts": 2,
        "note": "Quicker than tendus (Cecchetti: about twice the speed). Out on 1, in on 2."
      },
      "figure": "degage-side",
      "demoRef": null,
      "readinessCriteria": [
        "Brushes out to the side and closes neatly with straight legs, level hips and a low, steady height."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), pp. 55–56 (Battements tendus jetés)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Same as tendu simple, from 5th; after gliding along the floor the leg is thrown out to 45°; accent on the close in 5th; the hip must not rise; no stop at the extreme point; the toe touches the heel of the other foot passing 5th; to the side the leg must be exceptionally well turned out and hit the same point in 2nd each time."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 47 (Battements dégagés)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). From 5th, knees straight, open to 2nd pointe tendue, then carry the foot a little further, toe pointed well downwards, so it rises off the ground; lower to pointe tendue and return to 5th, alternating back and front; always return completely to 5th, not halfway in 3rd; executed at twice the speed of tendus; heels pressed together and forced outwards. Agrees with Vaganova on sliding out first, straight legs, turned-out leg and a full 5th. Heights differ (Cecchetti about four inches, Vaganova 45°) and so does the stop at pointe tendue, so the app leaves height to the teacher and gives no accent cue."
        }
      ]
    },
    {
      "id": "ph-f5",
      "placeholder": false,
      "slot": "Rond de jambe à terre",
      "name": "Rond de jambe on the floor",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3"
      ],
      "cues": [
        "Start in first. Slide your foot forward exactly as in a tendu.",
        "Draw a half-circle on the floor with your toe: front, round through the side, to behind.",
        "Bring the foot back in a straight line through first, lowering the heel, with both knees stretched.",
        "Keep both legs turned out and both knees straight the whole way round.",
        "En dedans is the same in reverse: start by going back, circle round to the front.",
        "Keep your hips and the top of your leg still; only the leg draws the circle.",
        "Keep your heel pushed forward and your toe reaching back, so the leg stays turned out."
      ],
      "commonMistakes": [
        {
          "mistake": "Cutting the corner: going from the side back through first instead of finishing the half-circle.",
          "fix": "Take the toe all the way round to behind (en dehors) or to the front (en dedans) before coming through first."
        },
        {
          "mistake": "Bent knees.",
          "fix": "Stretch both knees all the way round."
        },
        {
          "mistake": "Heel staying up as the foot passes through first.",
          "fix": "Lower the heel as you pass through first."
        },
        {
          "mistake": "Hips twisting to help the circle.",
          "fix": "Keep your hips square and still."
        }
      ],
      "bodyCheckpoints": [
        "Toe stays on the floor throughout the half-circle.",
        "Both knees straight; legs turned out.",
        "Heel lowered as the foot passes through first."
      ],
      "selfChecks": [
        "Did your toe draw a full half-circle?",
        "Did your heel go down in first?",
        "Did your hips stay still?"
      ],
      "tempo": {
        "bpm": 66,
        "counts": 4,
        "note": "One rond de jambe over 4 counts at first: 1 front, 2 side, 3 back, 4 through first."
      },
      "figure": "rond-de-jambe",
      "demoRef": null,
      "readinessCriteria": [
        "Ronds de jambe à terre en dehors and en dedans on each leg with straight knees, a full half-circle, the heel lowered in first and still hips."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. III Rotary movements of the legs: ronds de jambe par terre (fig. 23)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. En dehors begins from 1st; the leg moves forward as in battement tendu; the toe describes an arc through 2nd to a point opposite 1st at the back; from there a straight line back to the starting point, passing through 1st with the heel lowered and stretched-out knees. En dedans in the opposite direction. Finished by placing the leg in 5th. In fast time, preceded by a preparation: from 5th the leg goes forward with a plié on the supporting leg, arm in 1st; the leg is drawn to 2nd as the supporting knee straightens and the arm opens to 2nd. In very fast time the foot must still reach its extreme point backward (en dehors) or forward (en dedans). Common fault: the leg goes astray and does the opposite (from 2nd through 1st), which makes the movement too easy and gives the muscles too little work."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), pp. 49–50 (Ronds de jambe à terre)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Purpose: to turn the leg well outwards, keeping the point of the toe well back and the heel well forward. Knees straight; en dehors the foot goes from 1st to 4th front pointe tendue, sweeps outwards along the ground through 2nd to 4th back, then slides through 1st; en dedans in reverse; preparation with demi-plié on both feet, heels firmly on the ground, the arm following the foot from 4th en avant to 2nd. Agrees with Vaganova on the half-circle through 2nd, straight knees and passing through 1st."
        }
      ]
    },
    {
      "id": "ph-f6",
      "placeholder": false,
      "slot": "Relevé and échappé facing the barre",
      "name": "Relevés",
      "level": "foundation",
      "category": "barre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Face the barre and hold it lightly.",
        "Rise slowly onto the balls of both feet, evenly.",
        "Keep your ankles straight: don't roll in or out.",
        "Stay tall and lower down slowly with control.",
        "Keep your toes long, not gripping."
      ],
      "commonMistakes": [
        {
          "mistake": "Rolling in or out on the ankles at the top.",
          "fix": "Rise straight up through the middle of your feet."
        },
        {
          "mistake": "More weight on one foot.",
          "fix": "Share your weight evenly between both feet."
        },
        {
          "mistake": "Dropping down quickly.",
          "fix": "Lower with control, taking as long to come down as to go up."
        }
      ],
      "bodyCheckpoints": [
        "At the top: ankles straight, weight even on both feet, body upright.",
        "Heels lower slowly to the floor."
      ],
      "selfChecks": [
        "Did your ankles stay straight at the top?",
        "Was your weight even on both feet?",
        "Did you come down slowly?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 4,
        "note": "Rise for 2, lower for 2. Slow and controlled."
      },
      "figure": "releve",
      "demoRef": null,
      "readinessCriteria": [
        "Rises and lowers slowly with straight ankles and even weight, both feet, without help from a grown-up."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "side",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Kansas City Ballet School, Curriculum 2025-26, Levels 1 and 2",
          "url": "https://kcballet.org/wp-content/uploads/2025/09/KCBS-Curriculum-25-26.pdf",
          "accepted": true,
          "note": "Slow relevés; work both feet evenly; avoid rolling the arches, twisting the ankles or gripping the toes; relevés facing the barre at Level 2."
        },
        {
          "name": "His ballet school: December 2026 report card (private)",
          "url": "",
          "accepted": true,
          "note": "Teacher: slow, controlled relevés. Feet rubric: sustained relevés with the ankle bone lifted, not rolling in the arches."
        }
      ],
      "_note": "Checked against Vaganova (p. ~107, Temps relevé, fig. 46). Her 'relevé' is a different step: a rise on ONE leg from demi-plié while the other leg opens from sur le cou-de-pied (petit relevé at 45°, grand relevé at 90°), used to prepare for turns. She doesn't describe the plain two-foot rise taught here, so this skill stays sourced to the other accepted schools. Keep her petit relevé for the turns batch (pirouette preparation)."
    },
    {
      "id": "ph-f6e",
      "placeholder": false,
      "slot": "Relevé and échappé facing the barre",
      "name": "Échappés",
      "level": "foundation",
      "category": "jump",
      "status": "live",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f2",
        "ph-f7"
      ],
      "cues": [
        "Start in fifth, arms low and relaxed.",
        "Demi-plié with your heels firmly down.",
        "Push off through your heels and jump, toes pointed in the air.",
        "Land in second in a soft demi-plié: toes, then heels, then bend.",
        "Jump again and land back in fifth the same way.",
        "Keep the plié even on both legs."
      ],
      "commonMistakes": [
        {
          "mistake": "Heels lifting in the plié before the jump.",
          "fix": "Keep your heels down; they give you the push."
        },
        {
          "mistake": "Landing with straight, stiff legs.",
          "fix": "Land toes, heels, then bend into plié."
        },
        {
          "mistake": "Feet landing too wide or uneven in second.",
          "fix": "Land in the second you'd use for a plié in second."
        },
        {
          "mistake": "Arms flapping to help the jump.",
          "fix": "Keep your arms soft and still, low in front of you."
        }
      ],
      "bodyCheckpoints": [
        "Even plié on both legs, heels down, knees over toes.",
        "Pointed feet in the air.",
        "Upright back throughout."
      ],
      "selfChecks": [
        "Did your heels stay down in the plié?",
        "Did you land toes, heels, plié?",
        "Was your plié the same on both legs?"
      ],
      "tempo": {
        "bpm": 96,
        "counts": 4,
        "note": "Plié on 'and', jump out on 1, hold plié on 2, jump in on 3, straighten on 4. Learn it facing the barre first."
      },
      "figure": "echappe",
      "demoRef": null,
      "readinessCriteria": [
        "Six échappés in a row, facing the barre, with soft even landings and heels down in every plié."
      ],
      "checks": [
        {
          "measure": "jump-landing-knee-bend",
          "view": "side",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VII Jumps: petit échappé (fig. 51) and general rules",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Demi-plié in 5th, push off with the heels, jump with extended toes and straight knees into 2nd in demi-plié, keeping the rules for plié in 2nd; return the same way to 5th. Watch that the plié on both feet is even. Arms stay low in small jumps. General jump rules (Ch. VII): every jump begins with demi-plié, heels not lifted; the push comes from the heels; legs fully stretched in the air, knees, arches and toes; land toe, then heel, then demi-plié, then straighten the knees; the bigger the jump the deeper the plié; arms relaxed and low in small jumps, never jerking to help the legs."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), pp. 197–198 (Échappé sauté à la seconde)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Demi-plié on both feet and spring up; as the feet leave the ground open them to 2nd; land in 2nd allowing the knees to bend; spring again and land in 5th. Arms low (fifth en bas). Agrees with Vaganova on the plié start, opening to 2nd and closing back to 5th with soft landings. On the knees in the air the two books differ, so the app gives no cue about straight legs in the air."
        }
      ]
    },
    {
      "id": "ph-f7",
      "placeholder": false,
      "slot": "Small sautés facing the barre",
      "name": "Small jumps (sautés)",
      "level": "foundation",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f2"
      ],
      "cues": [
        "Stand in first, facing the barre with both hands resting on it.",
        "Demi-plié with your heels down.",
        "Push off through your heels and jump straight up.",
        "In the air, stretch your knees and point your toes.",
        "Land toes first, then heels, then sink into demi-plié.",
        "Then straighten your knees. Later, try it in second and fifth."
      ],
      "commonMistakes": [
        {
          "mistake": "Heels coming off the floor in the plié.",
          "fix": "Keep your heels down so they can push you up."
        },
        {
          "mistake": "Soft, bent knees and floppy feet in the air.",
          "fix": "Stretch your knees and point your toes the moment you leave the floor."
        },
        {
          "mistake": "Landing flat or with a thud.",
          "fix": "Roll down through the foot: toes, heels, plié."
        },
        {
          "mistake": "Gripping the barre and pulling with the arms.",
          "fix": "Rest your hands lightly; your legs do the work."
        }
      ],
      "bodyCheckpoints": [
        "Heels down in each plié; knees over toes.",
        "Legs fully stretched and feet pointed in the air.",
        "Spine upright; shoulders relaxed."
      ],
      "selfChecks": [
        "Were your toes pointed in the air?",
        "Did you land toes, heels, plié?",
        "Did your heels stay down in the plié?"
      ],
      "tempo": {
        "bpm": 104,
        "counts": 2,
        "note": "Plié on 'and', jump on the count. Repeat in a steady series."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Sixteen sautés in first with soft landings, heels down and stretched feet in the air."
      ],
      "checks": [
        {
          "measure": "jump-landing-knee-bend",
          "view": "side",
          "status": "not yet tested"
        },
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "works in tests"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VII Jumps: initial exercise and temps levé (fig. 48)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. For children and beginners: stand in 1st, demi-plié, push off with the heels and jump, extending the toes and arching the feet; come down touching the floor with the toes, lower onto the heels into demi-plié, then straighten the knees. The same is done from 2nd and 5th (temps levé). Jumps are easiest learned at the barre, facing it and holding on with both hands. General jump rules (Ch. VII): every jump begins with demi-plié, heels not lifted; the push comes from the heels; legs fully stretched in the air, knees, arches and toes; land toe, then heel, then demi-plié, then straighten the knees; the bigger the jump the deeper the plié; arms relaxed and low in small jumps, never jerking to help the legs."
        }
      ],
      "_note": "Draft: Vaganova is the only detailed accepted source so far. Needs a second accepted source before going live. Cecchetti's Allegro chapter (pp. 192–198) has temps levé only on one foot, so it doesn't confirm two-foot sautés."
    },
    {
      "id": "ph-f8",
      "placeholder": false,
      "slot": "Port de bras (1st and 3rd, no allongé)",
      "name": "Arms and port de bras",
      "level": "foundation",
      "category": "centre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Start in the preparatory position: arms low and rounded, hands close together but not touching, palms in.",
        "Keep a little space under your arms, so they don't touch your sides.",
        "Soft hands: fingers grouped and relaxed, not spread apart, thumb towards the middle finger.",
        "First position: lift your rounded arms in front of you, level with your tummy, just below your chest.",
        "Second position: open your arms to the side with soft elbows held up; keep them a little in front of you.",
        "Third position: rounded arms above your head, slightly in front, so you can see your hands without lifting your head.",
        "Shoulders stay down and still while the arms move.",
        "Arms always pass through first position on the way up.",
        "Coming down from second, breathe in as you open your hands, then breathe out and let them float down, fingers trailing a little."
      ],
      "commonMistakes": [
        {
          "mistake": "Shoulders lifting or pulling back.",
          "fix": "Keep your shoulders down and still; only the arms move."
        },
        {
          "mistake": "Elbows dropping, or pointy elbows.",
          "fix": "Hold your elbows up and round, so the arm makes one soft curve."
        },
        {
          "mistake": "Arms pulled behind you in second.",
          "fix": "Keep them a little in front, where you could just see them out of the corner of your eye."
        },
        {
          "mistake": "Floppy or bent-back wrists, or stiff, stretched fingers.",
          "fix": "Let the hand carry on the curve of the arm, fingers soft and grouped."
        },
        {
          "mistake": "Lifting the arms straight up to third without passing first.",
          "fix": "Go through first on the way up, every time."
        },
        {
          "mistake": "Lifting the head to look at the hands in third.",
          "fix": "Bring your arms slightly forward so you can see them with your head straight."
        }
      ],
      "bodyCheckpoints": [
        "Preparatory, 1st, 2nd and 3rd as in Vaganova figure 25.",
        "1st at diaphragm height; 2nd slightly rounded and held up from shoulder to elbow; 3rd above and a little in front of the head.",
        "Shoulders level and down throughout.",
        "First port de bras: preparatory, 1st, 3rd, open to 2nd, down to preparatory (Vaganova figure 26)."
      ],
      "selfChecks": [
        "Did your shoulders stay down?",
        "Were your elbows round and lifted?",
        "Could you see your hands in third without lifting your head?",
        "Did your arms go through first on the way up?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "First port de bras over 8 slow counts: 2 to first, 2 to third, 2 open to second, 2 breathe and lower."
      },
      "figure": "port-de-bras-1",
      "demoRef": null,
      "readinessCriteria": [
        "Shows the preparatory position, 1st, 2nd and 3rd with level, relaxed shoulders and rounded elbows, and does the first port de bras smoothly through first."
      ],
      "checks": [
        {
          "measure": "arm-height-evenness",
          "view": "front",
          "status": "not yet tested"
        },
        {
          "measure": "shoulder-level",
          "view": "front",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. IV The Arms: Positions of the arms (fig. 25) and Port de bras (figs 26–27)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Three positions plus the preparatory position. Preparatory: arms down, palms in, hands close not touching, elbows slightly rounded, arm not touching the body to the armpit. Hand: fingers grouped freely and soft, thumb to middle finger, wrist not bent, hand continues the curve of the arm. 1st: in front at diaphragm level, slightly bent, held up from shoulder to elbow. 2nd: open at the side, very slightly rounded, elbow held up, shoulders not drawn back or raised, forearm level with the elbow. 3rd: above the head, elbows rounded, palms in, close not touching, visible without raising the head. Lowering from 3rd via 2nd to preparatory done simply. Avoid drawing the arm back in 2nd and turning the palm down (breaks the line). Shoulders down and still; every arm movement passes through 1st. First port de bras: prep, 1st, 3rd, 2nd, prep. Lowering from 2nd: open the hands, deep quiet breath without lifting the shoulders, palms down, exhale and lower with fingers trailing slightly."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), pp. 22–26 (IV The study of the hand; V The positions of the arms; VI The theory of port de bras) and Plate IV",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Hand: fingers grouped, not pointing in all directions or separated; thumb rests on the second finger. Arms rounded so the point of the elbow is imperceptible; arms rounded in front are level with the fork of the ribs; in 2nd the arms must not pass beyond the line of the shoulders; arms above the head have the fingertips just within sight when the eyes are raised; hands about four inches apart, not crossing the centre line; shoulders low and open (IX). Arms pass through fifth en avant (Vaganova's first) when raised from one position to another (p. 57). Agrees with Vaganova on all the cues used. Names differ: Cecchetti's 5th en bas/en avant/en haut = Vaganova's preparatory/1st/3rd. Cecchetti keeps the wrist very slightly bent while Vaganova says not bent, so the app gives no wrist cue."
        },
        {
          "name": "Kansas City Ballet School, Curriculum 2025-26, Level 2",
          "url": "https://kcballet.org/wp-content/uploads/2025/09/KCBS-Curriculum-25-26.pdf",
          "accepted": true,
          "note": "Lists port de bras for Level 2 (Cecchetti 1st and 3rd port de bras, no allongé). Confirms the skill belongs at this level; it uses Cecchetti numbering, so the app uses Vaganova's names and says 'follow your teacher' on numbering."
        }
      ],
      "teacherNote": "Your teacher may use different numbers for the arm positions. Follow your teacher."
    },
    {
      "id": "ph-f9",
      "placeholder": false,
      "slot": "Temps lié",
      "name": "Temps lié",
      "level": "foundation",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f2",
        "ph-f3",
        "ph-f8"
      ],
      "cues": [
        "Start in fifth, right foot front, arms in preparatory.",
        "Demi-plié with both arms in first.",
        "Slide the front foot forward to a point, staying in plié on the back leg.",
        "Move your weight smoothly onto the front foot through the plié, and point the back foot behind; arms open, one up and one to the side.",
        "Close the back foot into fifth in demi-plié, arms back to first.",
        "Slide the front foot out to the side, then shift your weight across onto it, and close the other foot in front in fifth.",
        "Arms down to preparatory. Then the whole thing on the other foot.",
        "Keep the movement flowing: the weight passes through the plié, never with a bump."
      ],
      "commonMistakes": [
        {
          "mistake": "Straightening the supporting leg before the weight has moved across.",
          "fix": "Stay in plié until your weight has travelled onto the new foot."
        },
        {
          "mistake": "Jerky weight change.",
          "fix": "Pass smoothly through the plié between the two feet."
        },
        {
          "mistake": "Arms rushing ahead of the legs.",
          "fix": "Let the arms arrive with the feet, through first."
        }
      ],
      "bodyCheckpoints": [
        "Upright spine and level hips throughout the weight change.",
        "Arms pass through first between each position."
      ],
      "selfChecks": [
        "Did your weight move smoothly from one foot to the other?",
        "Did you stay low in plié while it moved?",
        "Did your arms go through first?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "Vaganova's beginner version: two bars of 4. Bar 1: plié in 5th; extend front foot; transfer (the plié falls between counts 2 and 3); close. Bar 2: the same to the side."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Does temps lié forward and to the side on each foot with a smooth weight transfer and coordinated arms."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. IV, Temps lié (in the centre)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. A widely used combination that starts in beginners' classes. Simplest form from 5th croisé, right foot front: demi-plié with both arms in 1st; right foot glides forward into croisé, left stays in demi-plié; weight shifts onto right foot, left points behind; left arm up, right arm to the side; left foot closes into 5th en face in demi-plié, left arm to 1st, right stays in 2nd; right toe slides to the side, weight shifts onto it opening the left arm to 2nd, left slides into 5th front in demi-plié; arms to preparatory; repeat on the other side and backwards. Beginners: two bars as described in the tempo note. 90° and sauté versions are for later."
        }
      ],
      "_note": "Draft: one detailed source. Needs a second accepted source for the steps before going live. Vaganova names the arm positions differently from Cecchetti; use the arm wording from 'Arms and port de bras'."
    },
    {
      "id": "ph-f10",
      "placeholder": false,
      "slot": "Tendu with weight change (croisé)",
      "name": "Tendu with a weight change",
      "level": "foundation",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3",
        "ph-f9"
      ],
      "cues": [
        "Start like a tendu: slide your foot out with the heel leading, toes on the floor.",
        "Keep both legs straight as the foot slides out.",
        "Bend into a demi-plié on both feet as you move your weight across.",
        "Move smoothly onto the new foot; the other foot ends pointed.",
        "Stand up tall on the new leg, hips level.",
        "Slide the free foot back in to close."
      ],
      "commonMistakes": [
        {
          "mistake": "Dropping onto the new foot with a bump.",
          "fix": "Pass smoothly through the plié so the weight glides across."
        },
        {
          "mistake": "Looking down at your feet.",
          "fix": "Keep your head up; your back stays upright."
        },
        {
          "mistake": "Rolling in on the feet as you plié.",
          "fix": "Keep the knees over the toes."
        }
      ],
      "bodyCheckpoints": [
        "Upright spine and level hips during the weight change.",
        "Knees over toes in the plié."
      ],
      "selfChecks": [
        "Did your weight glide across through the plié?",
        "Were your knees over your toes?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "Two counts out, two to transfer, two to point, two to close."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Shifts weight smoothly through demi-plié to front and side on each leg, with an upright back."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. II Battements tendus (pp. 51–55) and Ch. IV Temps lié",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Tendu technique as in Tendus; the weight transfer through demi-plié follows her temps lié, where the weight passes through the plié onto the extended foot. She does not describe this exact exercise separately."
        }
      ],
      "_note": "Draft: built from Vaganova's tendu and temps lié rules; she does not describe this exercise by name. Needs a second accepted source, ideally one describing croisé tendu with transfer at Level 1–2."
    },
    {
      "id": "ph-l1",
      "placeholder": false,
      "slot": "Adagio",
      "name": "Adagio: développés and poses",
      "level": "level2",
      "category": "centre",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1",
        "ph-f8",
        "ph-l2"
      ],
      "cues": [
        "Stand tall on a straight supporting leg, like a taut string.",
        "Slide your working foot up the front of your standing leg to the knee.",
        "Unfold the leg slowly to the front, side or back, keeping the knee and heel turned out.",
        "Pause at the end; that's where the control is.",
        "Lower the leg slowly with a stretched foot and close in fifth.",
        "Keep your shoulders down and level; your arms stay soft and low in small poses.",
        "Only lift the leg as high as you can control. Your teacher will tell you how high."
      ],
      "commonMistakes": [
        {
          "mistake": "Lifting the hip to get the leg higher.",
          "fix": "Keep both hips level, even if the leg is lower."
        },
        {
          "mistake": "Not bringing the foot up to the knee.",
          "fix": "Draw it all the way to the knee before you unfold."
        },
        {
          "mistake": "Hanging on the barre.",
          "fix": "Your barre arm stays softly bent; your legs hold you."
        },
        {
          "mistake": "Dropping the knee in attitude.",
          "fix": "Keep the knee lifted and well back, supported by the thigh."
        },
        {
          "mistake": "Leaning back in arabesque.",
          "fix": "Hold your back firmly; your body tips slightly forward as the leg goes up behind."
        }
      ],
      "bodyCheckpoints": [
        "Straight supporting leg, knee turned out.",
        "Hips level; shoulders level.",
        "Arabesque: straight working leg, shoulders level, held back; first arabesque arm forward opposite the working leg.",
        "Attitude: knee bent and lifted behind, knee not dropping."
      ],
      "selfChecks": [
        "Did you reach your knee before unfolding?",
        "Did you pause at the end?",
        "Did your hips stay level?",
        "Were your shoulders down?"
      ],
      "tempo": {
        "bpm": 54,
        "counts": 8,
        "note": "Slow: two counts up to the knee, two to unfold, two to hold, two to lower and close."
      },
      "figure": "developpe-side",
      "demoRef": null,
      "readinessCriteria": [
        "Développés front, side and back with a straight supporting leg, a clear pause at the top and level hips; holds first and second arabesque à terre with level shoulders."
      ],
      "checks": [
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "works in tests"
        },
        {
          "measure": "supporting-knee-straight",
          "view": "side",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. II Battements développés (fig. 19); Ch. V Poses: attitudes (figs 34–35) and arabesques (figs 36–37); Ch. IV arms in small poses; Introductory: construction of the lesson",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Développé: from 5th the sole glides up the supporting leg to the knee and opens, keeping knee and heel turned out; without reaching the knee it looks careless; slow tempo with a pause at the extreme point, especially in lower grades; supporting leg fully extended like a taut string, knee turned out; the barre arm freely bent and not strained. Poses: attitude has the lifted leg bent at the knee behind, the knee well back and never dropped; arabesque leg always fully extended, shoulders level, the back is the deciding factor; first arabesque: feet effacé, arm opposite the lifted leg forward, the other to the side, palms down, body inclined forward; second arabesque: arm on the same side as the leg forward, head to the audience. In small poses the arms are not raised high. Adagio starts easy, to acquire stability. Heights in the book (90°) are for later grades; the app uses à terre or low and defers to the teacher."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), Part IV Adagio, pp. 64–67 (introduction; Trois relevés)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Adagio's principal use is to develop balance on one foot. Développé: raise the working foot, toe pointed well downwards, until the toe is in line with the supporting knee, then extend the leg to the required position; lower without bending the knee; movements of arms, legs and head begin, continue and finish together. Agrees with Vaganova on drawing the foot to the knee before unfolding. Arabesque and attitude definitions in the Cecchetti book were not read; those pose cues rest on Vaganova."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 28 (X Attitudes; XI Arabesques)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Attitude: supported on one foot, the other raised with the knee bent, arms rounded. Arabesque: the other leg extended straight; the hand extended forward is in line with the centre between the eyes; the body leans forward in arabesques (IX). Agrees with Vaganova's definitions."
        }
      ],
      "_note": "Live: développé and poses confirmed by Vaganova + Cecchetti. Heights are set lower than the books; the app says 'your teacher will tell you how high'."
    },
    {
      "id": "ph-l2",
      "placeholder": false,
      "slot": "Fondu",
      "name": "Fondus",
      "level": "level2",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f2",
        "ph-f3"
      ],
      "cues": [
        "From fifth, bring your working foot to the ankle while your standing leg bends into demi-plié.",
        "Keep the bent standing knee turned out, over your toes.",
        "Open the working leg forward with the toes on the floor, and straighten the standing leg at the same time.",
        "Both legs finish straight together, like a flower opening.",
        "Come back to the ankle and plié again, then repeat to the side and to the back.",
        "Keep your hips level; the working knee doesn't lift."
      ],
      "commonMistakes": [
        {
          "mistake": "One leg finishing before the other.",
          "fix": "Bend together, straighten together."
        },
        {
          "mistake": "Standing knee rolling inwards in the plié.",
          "fix": "Keep that knee turned out over your toes."
        },
        {
          "mistake": "Working knee lifting or hip hitching up.",
          "fix": "Keep the hip down; on the floor the knee stays low."
        },
        {
          "mistake": "Sickled foot at the ankle.",
          "fix": "Wrap the foot neatly round the ankle, toes long."
        }
      ],
      "bodyCheckpoints": [
        "Supporting knee over toes in plié; both knees straight together at the end.",
        "Hips level; upright back.",
        "Working foot neatly at the ankle (front, or behind when going back)."
      ],
      "selfChecks": [
        "Did both legs straighten at the same time?",
        "Was your bending knee over your toes?",
        "Did your hips stay level?"
      ],
      "tempo": {
        "bpm": 66,
        "counts": 4,
        "note": "Melt down for two counts, open for two. Smooth, never jerky."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Fondus front, side and back on each leg with both knees bending and straightening together and level hips."
      ],
      "checks": [
        {
          "measure": "knee-bend-both",
          "view": "side",
          "status": "not yet tested"
        },
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "works in tests"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. II Battements fondus (fig. 17)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. The right foot moves from 5th to sur le cou-de-pied while the left does a demi-plié, knee turned out; then the right opens forward with the toes pointed on the floor while the left straightens at the same time; return to cou-de-pied and repeat to 2nd and back (passing cou-de-pied back). On the floor the knee is not raised and the leg not lifted; those come only at 45° or 90°. It is more complicated than other battements because the supporting leg works too. Sur le cou-de-pied (fig. 14 text): the sole, instep stretched, toes lowered, wraps the ankle."
        }
      ],
      "_note": "Draft: Vaganova is the only detailed accepted source so far. Needs a second accepted source before going live."
    },
    {
      "id": "ph-l3",
      "placeholder": false,
      "slot": "Changement (including Italian changement)",
      "name": "Changements",
      "level": "level2",
      "category": "jump",
      "status": "live",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f7"
      ],
      "cues": [
        "Start in fifth, right foot front, arms low and relaxed.",
        "Demi-plié, heels down.",
        "Push off through your heels and jump.",
        "In the air, keep your feet together in fifth for as long as you can.",
        "Change your feet only at the last moment, just enough to swap, not wide apart.",
        "Land with the other foot in front: toes, heels, plié.",
        "Italian changement: in the air, bend both knees to bring your feet up underneath you, then stretch to land. Follow your teacher's version."
      ],
      "commonMistakes": [
        {
          "mistake": "Legs flying wide apart in the air.",
          "fix": "Open them only as much as you need to swap feet."
        },
        {
          "mistake": "Changing feet too early.",
          "fix": "Hold the fifth in the air, then change at the last moment."
        },
        {
          "mistake": "Heels lifting in the plié.",
          "fix": "Keep them down; they're your springboard."
        },
        {
          "mistake": "Not landing in a clean fifth.",
          "fix": "Land with the feet fully crossed, heels down."
        }
      ],
      "bodyCheckpoints": [
        "Clean fifth before and after every jump.",
        "Feet held together in the air before the change.",
        "Upright back; arms relaxed in preparatory position."
      ],
      "selfChecks": [
        "Did your feet change cleanly?",
        "Did you land in a proper fifth?",
        "Did your heels go down in the plié?"
      ],
      "tempo": {
        "bpm": 104,
        "counts": 2,
        "note": "Plié on 'and', jump on the count; in a series the accent is down into the plié."
      },
      "figure": "changement",
      "demoRef": null,
      "readinessCriteria": [
        "Sixteen changements with a clean change and a clear fifth on every landing; Italian changement as his teacher sets it."
      ],
      "checks": [
        {
          "measure": "jump-landing-knee-bend",
          "view": "side",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VII Jumps: petit and grand changement de pieds (figs 49–50)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Petit changement: from 5th, demi-plié, push off, jump with toes extended and feet arched; coming down, change the feet; land toes then heels into demi-plié in 5th. Grand changement: deeper plié, push off forcefully with the heels, hold the legs together until the very last moment and only then change. Do not move the legs far apart, only as much as needed for the transfer. Arms relaxed from shoulders to hands, slightly curved as in preparatory position, never jerking to help the legs. The Italian school bends the knees in changement (fig. 50 shows Italian and Russian side by side). General jump rules (Ch. VII): every jump begins with demi-plié, heels not lifted; the push comes from the heels; legs fully stretched in the air, knees, arches and toes; land toe, then heel, then demi-plié, then straighten the knees; the bigger the jump the deeper the plié; arms relaxed and low in small jumps, never jerking to help the legs."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 110 (petit changement) and p. 127 (grand changement)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Petit changement: a little spring, so small the toes hardly leave the ground; the feet interchange and land in 5th, knees bending. Grand changement: leap upwards from both feet; in the air bend both knees and bring the soles together, heels well outwards; land in 5th allowing the knees to bend. Agrees with Vaganova on changing the feet, landing in a clean 5th and a soft plié. Cecchetti's bent-knee grand changement is the Italian version Vaganova mentions; the straight-leg detail is left to the teacher."
        }
      ],
      "_note": "Live: Vaganova + Cecchetti. Straight versus bent knees in the air differs by school (Italian changement bends them); the app leaves it to his teacher."
    },
    {
      "id": "ph-l4",
      "placeholder": false,
      "slot": "Petite allegro jumps",
      "name": "Petite allegro: assemblé and pas jeté",
      "level": "level2",
      "category": "jump",
      "status": "live",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f7",
        "ph-f4"
      ],
      "cues": [
        "Assemblé: from fifth, demi-plié and slide the back foot out to second along the floor, toes reaching the floor.",
        "Push off from the standing leg, toes stretched.",
        "Bring both legs together in the air and land in fifth at the same time, in demi-plié, with the other foot in front.",
        "Pas jeté: from fifth, demi-plié and slide one leg out to second along the floor.",
        "Push off and jump across onto that leg, landing in demi-plié.",
        "Bring the other foot to the ankle as you land, behind or in front.",
        "Arms stay low and still while you learn; your legs do the work."
      ],
      "commonMistakes": [
        {
          "mistake": "Foot slipping off line into a diagonal on the way out.",
          "fix": "Slide straight out to second."
        },
        {
          "mistake": "Landing on one foot then the other in assemblé.",
          "fix": "Both feet land together, at the same moment."
        },
        {
          "mistake": "Sloppy finish.",
          "fix": "Finish in a precise fifth every time."
        }
      ],
      "bodyCheckpoints": [
        "Precise fifth at the start and finish.",
        "Working leg straight out to second.",
        "Upright back; arms relaxed and low."
      ],
      "selfChecks": [
        "Did both feet land at the same time in assemblé?",
        "Did you finish in a proper fifth?",
        "Did your foot go straight out to the side?"
      ],
      "tempo": {
        "bpm": 96,
        "counts": 2,
        "note": "Assemblé is learned in two counts: out on 'and', together and land on 1, straighten on 2. Later it goes into one count."
      },
      "figure": "assemble",
      "demoRef": null,
      "readinessCriteria": [
        "Assemblés and pas jetés on both sides with even, simultaneous landings and precise fifths."
      ],
      "checks": [
        {
          "measure": "jump-landing-knee-bend",
          "view": "side",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VII Jumps: pas assemblé (fig. 53) and pas jeté (fig. 55)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Assemblé is the basis of the jump and among the first steps taught to beginners; it makes the dancer use all the muscles and prevents looseness. From 5th, demi-plié, slide the leg to the side so the extended toe reaches 2nd on the floor, push off from the other foot with toes extended, both feet return together to 5th in demi-plié, other foot front. Taught first in two counts, then the leg passes 2nd at a low height in one count. 2nd must be exact, not écarté forward or back. No arm participation at first; arms free, without stiffness; demand a precise 5th finish. Pas jeté beginning exercise: from 5th, demi-plié, the leg glides to 2nd on the floor, push off with the other foot, land on the working leg in demi-plié with the other foot sur le cou-de-pied. General jump rules (Ch. VII): every jump begins with demi-plié, heels not lifted; the push comes from the heels; legs fully stretched in the air, knees, arches and toes; land toe, then heel, then demi-plié, then straighten the knees; the bigger the jump the deeper the plié; arms relaxed and low in small jumps, never jerking to help the legs."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), Part IV Adagio enchaînements, pp. 132–134 and Part V Allegro pp. 192–193 (assemblé, jeté)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Petit assemblé: open the foot to 2nd en l'air (demi-position), spring lightly up on the other foot, in the air press both feet together and land in 5th. Jeté: spring up and land on the working foot, knee bending, in the place vacated by the other, which goes sur le cou-de-pied behind. Footnote: in jetés and assemblés the foot always brushes the ground before opening to 2nd. Agrees with Vaganova on brushing out along the floor, landing together in 5th (assemblé) and landing on one foot with the other at the ankle (jeté). Part V Allegro (pp. 192–193) adds: assemblé is a grand battement sauté; the foot slides to 2nd pointe tendue then rises; in the air both feet come together; land in 5th allowing the knees to bend, heels down, then straighten. Cecchetti bends the knees slightly in the air (plié à quart); Vaganova does not, so the app gives no cue about the knees in the air."
        }
      ]
    },
    {
      "id": "ph-l5",
      "placeholder": false,
      "slot": "Glissade",
      "name": "Glissade",
      "level": "level2",
      "category": "jump",
      "status": "live",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l4"
      ],
      "cues": [
        "Start in fifth, right foot front.",
        "Demi-plié and slide the right foot out to second along the floor, toes pointed.",
        "Glide across onto the right leg, with your feet barely leaving the floor.",
        "Slide the left foot in to close in fifth behind.",
        "Finish in demi-plié, ready for the next step.",
        "It's a glide, not a big jump and not a shuffle."
      ],
      "commonMistakes": [
        {
          "mistake": "Turning it into a big leap.",
          "fix": "Stay low; your feet only just leave the floor."
        },
        {
          "mistake": "Creeping along without leaving the floor at all.",
          "fix": "Give a little push so you glide across."
        },
        {
          "mistake": "Skipping the plié at the end.",
          "fix": "Finish in plié; that's what powers the next step."
        }
      ],
      "bodyCheckpoints": [
        "Starts and ends in demi-plié.",
        "Feet pointed as they slide; clean fifth at the finish.",
        "Upright back."
      ],
      "selfChecks": [
        "Did you start and finish in plié?",
        "Did you glide rather than jump?",
        "Did you close in a clean fifth?"
      ],
      "tempo": {
        "bpm": 96,
        "counts": 2,
        "note": "Slide out on 'and', glide across on 1, close in plié on 2."
      },
      "figure": "glissade",
      "demoRef": null,
      "readinessCriteria": [
        "Glissades to both sides, travelling smoothly with plié at start and finish and a clean fifth."
      ],
      "checks": [
        {
          "measure": "jump-landing-knee-bend",
          "view": "side",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VII Jumps: glissade (fig. 83)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Learned first without change of feet. From 5th right front, demi-plié, the right foot with pointed toe glides to 2nd; the body travels onto the right leg without lifting the feet off the floor (much); the left foot glides into 5th back; demi-plié. It begins and ends with plié; the final plié helps the next leap, so glissade is the best preparation for leaps. Wrong to do it like jeté fermé, and wrong to creep without leaving the floor."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 121 (glissade, within the Pas de chaconne enchaînement)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Demi-plié on both feet; slide one foot to 2nd keeping the toe on the floor while the other foot leaves the ground; arms to demi-seconde; lower the other foot into 5th and demi-plié. Agrees with Vaganova that it starts and ends in demi-plié, slides out along the floor and closes in 5th."
        }
      ]
    },
    {
      "id": "ph-l6",
      "placeholder": false,
      "slot": "Pirouette",
      "name": "Pirouettes",
      "level": "level2",
      "category": "turn",
      "status": "live",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f6",
        "ph-f8"
      ],
      "cues": [
        "First, learn the balance without turning: from fourth, demi-plié and push off the floor with both heels.",
        "Rise onto the ball of your standing foot (demi-pointe), pressing all your toes into the floor for a wide, steady base.",
        "Snap your working foot to the front of your ankle, close and quick.",
        "Arms come together, rounded in front of you, as your teacher shows you. Hold the balance, then finish in fourth in demi-plié.",
        "When that balance is steady, add one turn. Two and three come much later.",
        "Your arms give the force, never your shoulders or body. Just enough push: too little and you stop short, too much and you go past the front.",
        "Keep your body still and straight, and keep your eyes on the front: your head is the last thing to turn away and the first to come back, so you don't get dizzy."
      ],
      "commonMistakes": [
        {
          "mistake": "Throwing the shoulder to get round.",
          "fix": "The push comes from the arms; shoulders stay level and square."
        },
        {
          "mistake": "Wobbling on the standing foot.",
          "fix": "Press all your toes into the floor and rise to demi-pointe, no higher."
        },
        {
          "mistake": "Working foot loose or slow.",
          "fix": "Snap it to the ankle exactly where it needs to be."
        },
        {
          "mistake": "Jerking the arms.",
          "fix": "Bring them in firmly but smoothly, or you'll be thrown off the spot."
        },
        {
          "mistake": "Supporting heel rolling in as you push off.",
          "fix": "Keep that heel turned out as long as possible."
        },
        {
          "mistake": "Jumping onto the standing foot.",
          "fix": "Rise smoothly; don't hop."
        }
      ],
      "bodyCheckpoints": [
        "Starting position: clean fourth (or fifth), demi-plié with heels down.",
        "Finishing balance: high half-toe, working foot at the ankle, arms rounded in front, body upright.",
        "Clean finish in fourth or fifth demi-plié."
      ],
      "selfChecks": [
        "Did you push off with both heels?",
        "Did your foot snap to your ankle?",
        "Did you hold the finish without wobbling?",
        "Did you spot?"
      ],
      "tempo": {
        "bpm": 80,
        "counts": 8,
        "note": "Prepare on 1–2, plié on 3, rise and balance (or turn) on 4–6, finish on 7–8."
      },
      "figure": "pirouette-balance",
      "demoRef": null,
      "readinessCriteria": [
        "Holds the pirouette balance from fourth for a steady count of four, then single pirouettes en dehors with a clean finish on both sides."
      ],
      "checks": [
        {
          "measure": "pirouette-start-position",
          "view": "front",
          "status": "not yet tested"
        },
        {
          "measure": "finish-balance-hold",
          "view": "front",
          "status": "not yet tested"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. X Turns: preparation for study, tours from dégagé (figs 107–108), tours from 4th (figs 109–110), tours from 5th (figs 111–112), general remarks",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Order: turns on both feet (soutenu), half-turns, tours from dégagé, then from 4th, then from 5th. From 4th croisé, demi-plié, push off with both heels (very important), rise high on half-toe as if jumping onto it with a short push (Italian manner, strictly adhered to), place the working foot in a very close sur le cou-de-pied front just as sharply as needed for the turn; hold the pose to find a firm balance; finish in demi-plié in 4th. Arms: in the preparation one arm forward as in 3rd arabesque, the other to the side; rising, they join in 1st at 45°, rounded and firm; never jerk the arms. Teach one turn, later two and three. Force comes from the arms, never the body, which stays immobile, and never the shoulder; turn round the axis. En dedans: push off with the heel of the front foot, the other leg opens to 2nd at 45° and draws in. Supporting heel stays turned out at the start. General: body straight and held together; keep the front ('feel' the front) so as not to get dizzy; the head is not bent or turned off the axis."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), Part IV Adagio enchaînements, pp. 84, 132 and 162 (pirouettes en dedans; tours en dehors sur le cou-de-pied)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Preparation in 4th or 5th with demi-plié on both feet; rise on demi-pointe and, exactly at the start of the turn, bring the working foot sur le cou-de-pied front; finish by lowering the heel into demi-plié. Agrees with Vaganova on the plié preparation, the foot placed at the ankle at the very start, and the demi-plié finish. Arm positions during the turn are named differently (Cecchetti fifth en bas, Vaganova first at 45°), so the app only says 'rounded in front of you'. Plate VII, figs 34a–34b, shows the head position in a pirouette as the body turns away from the spectator and as it returns, i.e. the head stays to the front and comes round last; this supports Vaganova's 'keep the front' cue. Text (p. 27, VIII): in pirouettes the head is the last to move as the body turns away and the first to move as it returns. Observations on pirouettes (p. 162): press all the toes of the supporting foot strongly against the ground to widen the base; the supporting foot rises no further than demi-pointe (three-quarter pointe); do not jump on the supporting foot; head last to turn away, first to return; the force comes from the sweep of the arm, too little stops the turn early and too much carries past the point. Vaganova's preparation exercise has a short push 'as if jumping' onto a high half-toe; because Cecchetti says not to jump, the app uses neither 'hop' nor 'high' and says demi-pointe."
        }
      ],
      "_note": "Live: Vaganova + Cecchetti. The app checks only the starting position and the finishing balance, never counts rotations."
    },
    {
      "id": "ph-l7",
      "placeholder": false,
      "slot": "Piqué turns",
      "name": "Piqué turns",
      "level": "level2",
      "category": "turn",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l6"
      ],
      "cues": [
        "Step straight onto a high half-toe on a straight leg.",
        "Snap the other foot to the ankle as you step.",
        "Arms come together rounded in front.",
        "Keep your body straight and still, and spot the corner you're travelling to.",
        "Step down softly into plié, ready for the next one."
      ],
      "commonMistakes": [
        {
          "mistake": "Bent standing leg.",
          "fix": "Step onto a fully straight leg."
        },
        {
          "mistake": "Leaning into the turn.",
          "fix": "Stay upright over the standing foot."
        },
        {
          "mistake": "Losing the spot.",
          "fix": "Pick a point and keep coming back to it."
        }
      ],
      "bodyCheckpoints": [
        "Straight supporting leg on high half-toe.",
        "Working foot at the ankle; arms rounded in front.",
        "Upright body."
      ],
      "selfChecks": [
        "Was your standing leg straight?",
        "Did you spot?",
        "Did you stay upright?"
      ],
      "tempo": {
        "bpm": 80,
        "counts": 2,
        "note": "Step and turn on 1, step down on 2."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Piqué turns en dedans along a diagonal, upright with a straight supporting leg and steady spotting."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. X Turns: general remarks on tours",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Vaganova does not describe piqué turns separately. Only her general turn rules apply here: body straight and held together, keep the front so as not to get dizzy, head not bent or turned off the axis, force from the arms and not the shoulder."
        }
      ],
      "_note": "Draft: the step itself needs TWO accepted sources (Vaganova doesn't describe piqué turns). Only the general turn cues come from Vaganova. Cue list is provisional until sources are added."
    },
    {
      "id": "ph-l8",
      "placeholder": false,
      "slot": "Chaîné turns",
      "name": "Chaîné turns",
      "level": "level2",
      "category": "turn",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l6"
      ],
      "cues": [
        "Travel on a diagonal on high half-toe, feet close together.",
        "When turning to the right, step onto the right foot; at the end of each turn the left foot goes in front of where the right one was, never behind.",
        "To start, push your right arm forward, then bring both arms together in front.",
        "As you get faster, your arms only make tiny movements, close to your body.",
        "Hold your back perfectly straight. Never bend.",
        "Spot the corner you're travelling to.",
        "Finish with a sudden stop, perfectly still, in a clear pose."
      ],
      "commonMistakes": [
        {
          "mistake": "Feet stepping wide apart.",
          "fix": "Keep them close together; you're rolling, not walking."
        },
        {
          "mistake": "Arms flinging out.",
          "fix": "Keep them close to the body once you speed up."
        },
        {
          "mistake": "Bending at the waist.",
          "fix": "Hold your back firmly straight."
        },
        {
          "mistake": "Wobbly finish.",
          "fix": "Stop sharply and hold the pose."
        }
      ],
      "bodyCheckpoints": [
        "Feet close together on high half-toe.",
        "Arms close to the body.",
        "Straight back; clean, motionless finish."
      ],
      "selfChecks": [
        "Did your feet stay close together?",
        "Did your back stay straight?",
        "Did you finish in a still pose?"
      ],
      "tempo": {
        "bpm": 120,
        "counts": 2,
        "note": "Each turn in two quick counts; start slower, repeating the arm movement each turn."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "A line of chaîné turns along a diagonal with feet together, a straight back and a held finish."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. X Turns: tours chaînés (fig. 115) and general remarks",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. 'Tours chaînés déboulés', a chain of rolling balls, done in very fast tempo, travelling diagonally. Turning right, the turn is on the right leg; at the end of the turn the left foot is placed in front on the spot of the right one (never back). Push by thrusting the right arm forward, then join the arms in front; at first the arm movement is repeated every turn; when faster, only small movements, not far from the body. The feet do not step but stay close together. Back forcefully straight, never bending. Ends with an unexpected stop, perfectly motionless in a definite pose. Done on half-toe."
        }
      ],
      "_note": "Draft: Vaganova is the only detailed accepted source so far. Needs a second accepted source before going live."
    },
    {
      "id": "ph-l9",
      "placeholder": false,
      "slot": "Royale and entrechat",
      "name": "Royale and entrechat quatre",
      "level": "level2",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l3"
      ],
      "cues": [
        "These grow out of changement: same plié, same push, same clean fifth.",
        "Royale: from fifth, right foot front, demi-plié and jump; open your legs slightly, beat your calves together with the right leg still in front, open slightly again, and land with the right foot behind.",
        "Entrechat quatre: from fifth, right foot front, jump; open slightly, beat with the right leg behind, open again, and land in fifth with the right foot in front.",
        "Keep it small and close to the floor; the opening and crossing are quick and sharp.",
        "Both legs do the beating, not just one.",
        "Land toes, heels, plié, in a clean fifth."
      ],
      "commonMistakes": [
        {
          "mistake": "Jumping very high to fit the beat in.",
          "fix": "Keep it low and sharp; that's the whole point."
        },
        {
          "mistake": "Only one leg moving.",
          "fix": "Both legs open and cross together."
        },
        {
          "mistake": "Legs opening wide.",
          "fix": "Open just enough to beat."
        },
        {
          "mistake": "Landing out of fifth.",
          "fix": "Finish in a precise fifth."
        }
      ],
      "bodyCheckpoints": [
        "Clean fifth before and after.",
        "Small, low jump.",
        "Upright back; arms relaxed and low."
      ],
      "selfChecks": [
        "Did you feel both legs beat?",
        "Did you keep the jump small?",
        "Did you land in a clean fifth?"
      ],
      "tempo": {
        "bpm": 104,
        "counts": 2,
        "note": "Plié on 'and', jump and beat on the count."
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [
        "Royales and entrechats quatre in a series, small and sharp, with both legs beating and clean fifths."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "front",
          "status": "cue only"
        }
      ],
      "sources": [
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969), Ch. VIII Beats: royal, entrechat-quatre (fig. 88)",
          "url": "https://archive.org/details/basicprincipleso0000vaga",
          "accepted": true,
          "note": "Number-one source. Royal: 5th right front, demi-plié, small jump, open both legs slightly, with the right leg in front beat the calf of the left against the calf of the right, slightly open to the side, and the right leg goes back into 5th in demi-plié. Entrechat-quatre: 5th right front, demi-plié, small jump, open slightly and beat the calf of the left against the calf of the right which is at the back, slightly open and finish right front in 5th in demi-plié; four parts: opening, beat back, opening, closing. Its brilliance is to do it as close to the floor as possible, sharply opening and crossing; it must be felt that both legs beat. It is easier to begin beats with échappé, then assemblé and jeté."
        },
        {
          "name": "Cyril W. Beaumont and Stanislas Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method), p. 134 (entrechat quatre)",
          "url": "https://archive.org/details/manualoftheorypr0000beau",
          "accepted": true,
          "note": "Second-ranked method (his school's 'some Cecchetti'). Entrechat quatre: spring up on both feet, interchange the feet in the air beating one against the other, interchange again and land in 5th, knees bending. Agrees with Vaganova that both feet beat and the landing is a clean 5th. Cecchetti bends the knees in the air; Vaganova's jump rules have legs stretched, so the app gives no cue about the knees in the air. Royale not read in Cecchetti."
        }
      ],
      "_note": "Entrechat quatre confirmed by Vaganova + Cecchetti; royale still Vaganova-only. Needs Cecchetti's royale (or another accepted source) before going live. Knee position in the air left to the teacher (sources differ)."
    },
    {
      "id": "ph-s1",
      "placeholder": false,
      "slot": "Plank (core strength)",
      "name": "Plank",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Starting position: lie on your front.",
        "Put your forearms on the floor with your elbows under your shoulders.",
        "Tuck your toes under.",
        "Lift your body so it makes one straight line from your head to your heels.",
        "Pull your tummy in and keep your hips level, not sagging or poking up.",
        "Keep breathing steadily while you hold.",
        "Coming out: lower your knees to the floor, then lie down and rest."
      ],
      "cues": [
        "Forearms on the floor, elbows under your shoulders.",
        "Make one straight line from your head to your heels.",
        "Pull your tummy in; don't let your hips sag or poke up.",
        "Keep breathing steadily."
      ],
      "commonMistakes": [
        "Hips sagging towards the floor.",
        "Bottom poking up in the air.",
        "Holding your breath."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Was my body in one straight line?",
        "Did I keep breathing?",
        "Did my back feel comfortable?"
      ],
      "safety": [
        "Do this after the warm-up.",
        "If your back hurts or your hips start to sag, rest your knees on the floor or stop.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts."
      ],
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [],
      "_note": "Kept draft on merge (Dec 21): no accepted sources, and the two-source rule applies until a grown-up decides otherwise. Parent-set, not from an accepted source. Hold: 30 s, progressing to 60 s (parent decision). The 10-second step and the 'only with good form' rule are my assumptions; change freely. The position cues are standard plank cues, not taken from an accepted source. tempo is only the '5 6 7 8' lead-in. Steps are parent-set (you asked for reasonable assumptions here), not from accepted sources. Under the strict rule they would all read 'Your teacher will show you this part.'",
      "_parentSet": true,
      "tempo": {
        "bpm": 60,
        "counts": 8
      },
      "hold": {
        "seconds": 30,
        "times": 1
      },
      "holdProgression": {
        "startSeconds": 30,
        "maxSeconds": 60,
        "stepSeconds": 10,
        "rule": "Go up one step only when he holds the current time with a straight line and steady breathing."
      }
    },
    {
      "id": "ph-s2",
      "placeholder": false,
      "slot": "Butterfly stretch (hips)",
      "name": "Butterfly stretch",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Only do this when you're already warm, after practice or after the warm-up.",
        "Starting position: Your teacher will show you this part.",
        "Moving into the stretch: Your teacher will show you this part.",
        "Stay still and hold the stretch for 30 seconds.",
        "Feel a mild stretch, never pain.",
        "Coming out and resting: Your teacher will show you this part."
      ],
      "cues": [
        "Ease into the stretch slowly and stay still.",
        "Stretch only to a mild pull, never to pain."
      ],
      "commonMistakes": [
        "Stretching before you're warm.",
        "Pushing until it hurts."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Was I warm before I started?",
        "Did it feel like a mild pull, not pain?",
        "Did I stay still rather than bounce?"
      ],
      "safety": [
        "Only stretch when you're already warm: after practice, or after the warm-up.",
        "Stop straight away if anything feels sharp or painful.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts.",
        "Don't press your knees down with your hands or elbows."
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8
      },
      "hold": {
        "seconds": 30,
        "times": 3
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [
        {
          "name": "IADMS Resource Paper: Stretching for Dancers (Critchfield, 2011)",
          "accepted": true,
          "ref": "pp. 2–6: static stretch; when to stretch; how much to stretch; summary. Copy read at https://www.tanzvereinigung-schweiz.ch/assets/cache/media/PDF/Stretching_Brenda%20Critchfield.pdf"
        },
        {
          "name": "IADMS Resource Paper: The Importance of a Good Warm-Up (Kozai & Surgenor, IADMS Dance Educators' Committee, 2017)",
          "accepted": true,
          "ref": "Sections: warm-up structure; role of stretching in a warm-up; how long effects last. https://iadms.org/media/5788/iadms-resource-paper-the-importance-of-a-good-warm-up.pdf"
        }
      ],
      "_note": "Draft. No accepted source describes how to do this exercise (body position, what to feel), so there are no exercise-specific cues; the cues are the IADMS general stretching rules only. Needs his teacher (or another accepted source) to describe the position before it can go live. Hold 30 s, 3 times, is from Stretching for Dancers alone ('remain in that position for 30 seconds', 'repeated three to four times'; summary: 'three to five bouts of 30 seconds'); 3 is the lowest number all its statements share. No rest time is given in either paper, so restSeconds is left out. Neither paper gives different holds for children. tempo here is only the app's '5 6 7 8' lead-in, not a technique claim. Steps: 1 (stretch only when warm) agrees across both IADMS papers and Cecchetti p. 33; 4 (hold still) agrees across both IADMS papers' description of static stretching, with the 30 s from Stretching for Dancers; 5 (mild stretch, not pain) is Stretching for Dancers, with the warm-up paper agreeing that stretching is slow and controlled and pain must be noticed. Steps 2, 3 and 6 (starting position, moving in, coming out and resting) are not covered by any accepted source, so they say 'Your teacher will show you this part.'"
    },
    {
      "id": "ph-s3",
      "placeholder": false,
      "slot": "Frog stretch (hips)",
      "name": "Frog stretch",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Only do this when you're already warm, after practice or after the warm-up.",
        "Starting position: Your teacher will show you this part.",
        "Moving into the stretch: Your teacher will show you this part.",
        "Stay still and hold the stretch for 30 seconds.",
        "Feel a mild stretch, never pain.",
        "Coming out and resting: Your teacher will show you this part."
      ],
      "cues": [
        "Ease into the stretch slowly and stay still.",
        "Stretch only to a mild pull, never to pain."
      ],
      "commonMistakes": [
        "Stretching before you're warm.",
        "Pushing until it hurts."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Was I warm before I started?",
        "Did it feel like a mild pull, not pain?",
        "Did I stay still rather than bounce?"
      ],
      "safety": [
        "Only stretch when you're already warm: after practice, or after the warm-up.",
        "Stop straight away if anything feels sharp or painful.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts.",
        "Don't press your knees towards the floor."
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8
      },
      "hold": {
        "seconds": 30,
        "times": 3
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [
        {
          "name": "IADMS Resource Paper: Stretching for Dancers (Critchfield, 2011)",
          "accepted": true,
          "ref": "pp. 2–6: static stretch; when to stretch; how much to stretch; summary. Copy read at https://www.tanzvereinigung-schweiz.ch/assets/cache/media/PDF/Stretching_Brenda%20Critchfield.pdf"
        },
        {
          "name": "IADMS Resource Paper: The Importance of a Good Warm-Up (Kozai & Surgenor, IADMS Dance Educators' Committee, 2017)",
          "accepted": true,
          "ref": "Sections: warm-up structure; role of stretching in a warm-up; how long effects last. https://iadms.org/media/5788/iadms-resource-paper-the-importance-of-a-good-warm-up.pdf"
        }
      ],
      "_note": "Draft, and keep it draft until his teacher says which frog she means. No accepted source describes how to do this exercise (body position, what to feel), so there are no exercise-specific cues; the cues are the IADMS general stretching rules only. Needs his teacher (or another accepted source) to describe the position before it can go live. Safety flag (not an accepted source): a dance-teacher column says the frog lying on the stomach can injure the knees and suggests the version lying on the back. The warm-up paper also warns against over-stretching the hip adductors, especially in hypermobile dancers. Hold 30 s, 3 times, is from Stretching for Dancers alone ('remain in that position for 30 seconds', 'repeated three to four times'; summary: 'three to five bouts of 30 seconds'); 3 is the lowest number all its statements share. No rest time is given in either paper, so restSeconds is left out. Neither paper gives different holds for children. tempo here is only the app's '5 6 7 8' lead-in, not a technique claim. Steps: 1 (stretch only when warm) agrees across both IADMS papers and Cecchetti p. 33; 4 (hold still) agrees across both IADMS papers' description of static stretching, with the 30 s from Stretching for Dancers; 5 (mild stretch, not pain) is Stretching for Dancers, with the warm-up paper agreeing that stretching is slow and controlled and pain must be noticed. Steps 2, 3 and 6 (starting position, moving in, coming out and resting) are not covered by any accepted source, so they say 'Your teacher will show you this part.'"
    },
    {
      "id": "ph-s4",
      "placeholder": false,
      "slot": "Seated forward fold (hamstrings)",
      "name": "Seated forward fold",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Only do this when you're already warm, after practice or after the warm-up.",
        "Starting position: Your teacher will show you this part.",
        "Moving into the stretch: Your teacher will show you this part.",
        "Stay still and hold the stretch for 30 seconds.",
        "Feel a mild stretch, never pain.",
        "Coming out and resting: Your teacher will show you this part."
      ],
      "cues": [
        "Ease into the stretch slowly and stay still.",
        "Stretch only to a mild pull, never to pain."
      ],
      "commonMistakes": [
        "Stretching before you're warm.",
        "Pushing until it hurts."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Was I warm before I started?",
        "Did it feel like a mild pull, not pain?",
        "Did I stay still rather than bounce?"
      ],
      "safety": [
        "Only stretch when you're already warm: after practice, or after the warm-up.",
        "Stop straight away if anything feels sharp or painful.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts."
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8
      },
      "hold": {
        "seconds": 30,
        "times": 3
      },
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [
        {
          "name": "IADMS Resource Paper: Stretching for Dancers (Critchfield, 2011)",
          "accepted": true,
          "ref": "pp. 2–6: static stretch; when to stretch; how much to stretch; summary. Copy read at https://www.tanzvereinigung-schweiz.ch/assets/cache/media/PDF/Stretching_Brenda%20Critchfield.pdf"
        },
        {
          "name": "IADMS Resource Paper: The Importance of a Good Warm-Up (Kozai & Surgenor, IADMS Dance Educators' Committee, 2017)",
          "accepted": true,
          "ref": "Sections: warm-up structure; role of stretching in a warm-up; how long effects last. https://iadms.org/media/5788/iadms-resource-paper-the-importance-of-a-good-warm-up.pdf"
        }
      ],
      "_note": "Draft. No accepted source describes how to do this exercise (body position, what to feel), so there are no exercise-specific cues; the cues are the IADMS general stretching rules only. Needs his teacher (or another accepted source) to describe the position before it can go live. Stretching for Dancers warns that lying forward in second position (legs wide) for long periods compresses the hip; keep this fold with the legs together unless his teacher says otherwise. Hold 30 s, 3 times, is from Stretching for Dancers alone ('remain in that position for 30 seconds', 'repeated three to four times'; summary: 'three to five bouts of 30 seconds'); 3 is the lowest number all its statements share. No rest time is given in either paper, so restSeconds is left out. Neither paper gives different holds for children. tempo here is only the app's '5 6 7 8' lead-in, not a technique claim. Steps: 1 (stretch only when warm) agrees across both IADMS papers and Cecchetti p. 33; 4 (hold still) agrees across both IADMS papers' description of static stretching, with the 30 s from Stretching for Dancers; 5 (mild stretch, not pain) is Stretching for Dancers, with the warm-up paper agreeing that stretching is slow and controlled and pain must be noticed. Steps 2, 3 and 6 (starting position, moving in, coming out and resting) are not covered by any accepted source, so they say 'Your teacher will show you this part.'"
    },
    {
      "id": "ph-s5",
      "placeholder": false,
      "slot": "Pointing and flexing (feet and ankles)",
      "name": "Pointing and flexing",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Starting position: sit tall on the floor with your legs straight out in front.",
        "Rest your hands on the floor beside you.",
        "Point: stretch your ankle, then your toes.",
        "Flex: pull your toes back, then your whole foot towards you.",
        "Point and flex 8 times, slowly and smoothly.",
        "Keep your knees still and your back tall.",
        "Coming out: relax your feet and rest."
      ],
      "cues": [
        "Sit tall with your legs straight out in front.",
        "Point: stretch your ankle, then your toes.",
        "Flex: pull your toes back, then your whole foot towards you.",
        "Move slowly and smoothly; keep your knees still."
      ],
      "commonMistakes": [
        "Curling the toes before the ankle has stretched.",
        "Feet rolling inwards (sickling).",
        "Slumping the back."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Did my ankles stretch before my toes?",
        "Did my feet stay straight, not rolling in?",
        "Did I sit tall?"
      ],
      "safety": [
        "Stop if your feet or ankles cramp or hurt.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts."
      ],
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [],
      "_note": "Kept draft on merge (Dec 21): no accepted sources, and the two-source rule applies until a grown-up decides otherwise. Parent-approved assumption, not from an accepted source. Both feet together: point for 2 counts, flex for 2 counts, 8 times (reps 8). It's continuous movement, so it fits the warm-up's joint-mobilising section (IADMS warm-up paper), but neither IADMS paper names it. Vaganova and Cecchetti describe the pointed foot only inside barre exercises. Steps are parent-set (you asked for reasonable assumptions here), not from accepted sources. Under the strict rule they would all read 'Your teacher will show you this part.'",
      "_parentSet": true,
      "tempo": {
        "bpm": 60,
        "counts": 4
      }
    },
    {
      "id": "ph-combo",
      "placeholder": true,
      "slot": "A combination from class, learned in sections",
      "name": "Placeholder COMBO",
      "level": "practice",
      "category": "practice",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for COMBO. Real cues come from verified sources.",
        "Placeholder cue 2 for COMBO."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Placeholder question 1 for COMBO?",
        "Placeholder question 2 for COMBO?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-bend",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-warmup",
      "placeholder": false,
      "slot": "A short warm-up before the stretches (and before barre)",
      "name": "Warm-up",
      "level": "conditioning",
      "category": "warmup",
      "status": "live",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "steps": [
        "Raise your pulse: march, then jog lightly on the spot, then step side to side.",
        "Move your joints and muscles through their whole range, slowly and smoothly.",
        "Keep moving the whole time; don't stop to hold a stretch.",
        "Keep going until your body feels warm and a little out of breath.",
        "Then go to the barre and start with pliés."
      ],
      "cues": [
        "Move slowly and smoothly, without holding.",
        "Keep going until you feel warm."
      ],
      "commonMistakes": [
        "Using held stretches as the warm-up.",
        "Rushing the movements while muscles are still cold."
      ],
      "bodyCheckpoints": [],
      "selfChecks": [
        "Do I feel warm and a little out of breath?",
        "Did I keep moving instead of holding stretches?"
      ],
      "safety": [
        "Held stretches are not part of the warm-up.",
        "Start your practice or stretches straight after the warm-up, before you cool down again.",
        "App rule (parent): never forced, no bouncing, no pressing on the knees, stop if it hurts."
      ],
      "figure": null,
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": [
        {
          "name": "IADMS Resource Paper: The Importance of a Good Warm-Up (Kozai & Surgenor, IADMS Dance Educators' Committee, 2017)",
          "accepted": true,
          "ref": "Sections: warm-up structure; role of stretching in a warm-up; how long effects last. https://iadms.org/media/5788/iadms-resource-paper-the-importance-of-a-good-warm-up.pdf"
        },
        {
          "name": "IADMS Resource Paper: Stretching for Dancers (Critchfield, 2011)",
          "accepted": true,
          "ref": "pp. 2–6: static stretch; when to stretch; how much to stretch; summary. Copy read at https://www.tanzvereinigung-schweiz.ch/assets/cache/media/PDF/Stretching_Brenda%20Critchfield.pdf"
        },
        {
          "name": "Beaumont & Idzikowski, A Manual of the Theory and Practice of Classical Theatrical Dancing (Cecchetti Method)",
          "accepted": true,
          "ref": "p. 33, Exercises at the Bar (value of): barre exercises 'render the joints and muscles soft and pliable'; doing grands battements without first doing pliés leaves the muscles 'stiff and hard', so the sudden stretch could cause a strain. https://archive.org/details/manualoftheorypr0000beau"
        },
        {
          "name": "Agrippina Vaganova, Basic Principles of Classical Ballet (Dover, 1969)",
          "accepted": true,
          "ref": "Introductory: Construction of the lesson (barre begins with pliés, starting in 1st position). https://archive.org/details/basicprincipleso0000vaga"
        }
      ],
      "_note": "Live from Dec 23 as parent-set content (a parent approved the exact steps and times). The structure is the IADMS warm-up paper's: pulse-raising (its examples: brisk walking or light jogging), then joint mobilising, then dynamic stretching; no held stretches over about 15 s. The named movements and times are the parent's choice, not from a source: the paper gives no exercises for children and says a thorough warm-up is about 15-20 minutes; about 5 minutes was chosen because the barre (pliés first) continues the warm-up (Cecchetti p. 33, Vaganova). Plank and Pointing and flexing (both parent-set, Dec 21) form the floor section; Plank's line is taken from its own entry. No jumps (locked until the parent safety check). Earlier draft note: Draft: the warm-up content comes from the IADMS warm-up paper (pulse-raising, then joint mobilising, then dynamic stretching; held stretches over 15 s don't belong in a warm-up). Stretching for Dancers agrees only on the general point that pre-class time is not for flexibility work, so the structure has one detailed source. The paper says a thorough warm-up takes about 15–20 minutes, depending on whether the dancer has already been active, the temperature and space; it doesn't give a shorter version, so no duration, tempo or reps are set. No guidance specific to children. Cecchetti (p. 33) supports the order: prepare the muscles before big movements, and start the barre with pliés, which make the joints and muscles soft and pliable. He doesn't describe a separate warm-up before the barre. Steps: step 1 (how to start: the pulse-raiser, e.g. brisk walking or light jogging) is from the IADMS warm-up paper only, so it says 'Your teacher will show you this part.' Steps 2–3 (dynamic, not held) agree across both IADMS papers; step 4 (be warm first) agrees across both IADMS papers and Cecchetti p. 33; step 5 (pliés first) agrees across Vaganova and Cecchetti. No tempo or reps are given by any source, so tempo is left out.",
      "_parentSet": true,
      "sequence": [
        {
          "group": "Raise your pulse",
          "name": "March on the spot",
          "text": "March on the spot, swinging your arms.",
          "seconds": 45
        },
        {
          "group": "Raise your pulse",
          "name": "Light jog",
          "text": "Jog lightly on the spot, landing softly.",
          "seconds": 45
        },
        {
          "group": "Raise your pulse",
          "name": "Side steps",
          "text": "Step side to side, swinging your arms across and open.",
          "seconds": 30
        },
        {
          "group": "Loosen your joints",
          "name": "Head turns",
          "text": "Turn your head slowly to look right, then left, 4 times each way. No rolling the head round.",
          "seconds": 20
        },
        {
          "group": "Loosen your joints",
          "name": "Shoulder rolls",
          "text": "Roll your shoulders backwards, 8 times.",
          "seconds": 20
        },
        {
          "group": "Loosen your joints",
          "name": "Arm circles",
          "text": "Arm circles, small to big: 8 forwards, then 8 backwards.",
          "seconds": 30
        },
        {
          "group": "Loosen your joints",
          "name": "Hip circles",
          "text": "Hands on your hips, circle your hips: 4 times each way.",
          "seconds": 20
        },
        {
          "group": "Loosen your joints",
          "name": "Ankle circles",
          "text": "Holding the barre, circle each ankle: 8 times each way, each foot.",
          "seconds": 30
        },
        {
          "group": "Stretch on the move",
          "name": "High knees",
          "text": "March with your knees lifting high.",
          "seconds": 20
        },
        {
          "group": "Stretch on the move",
          "name": "Leg swings",
          "text": "Holding the barre, swing one leg gently forwards and back, 8 times, then the other leg. Start small; swing higher only if it feels easy.",
          "seconds": 40
        },
        {
          "group": "On the floor",
          "name": "Plank",
          "text": "Forearms on the floor, elbows under your shoulders. One straight line from your head to your heels, tummy in, keep breathing. Knees down if your back hurts.",
          "seconds": 30
        },
        {
          "group": "On the floor",
          "name": "Pointing and flexing",
          "text": "Sit tall, legs straight out in front. Point: ankle, then toes. Flex: toes back, then your whole foot. 8 times, slowly.",
          "seconds": 60
        }
      ]
    },
    {
      "id": "ph-greeting",
      "placeholder": true,
      "slot": "Greeting",
      "name": "Placeholder GREETING",
      "level": "ceremony",
      "category": "ceremony",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for GREETING. Real cues come from verified sources.",
        "Placeholder cue 2 for GREETING."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-bow",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    },
    {
      "id": "ph-reverence",
      "placeholder": true,
      "slot": "Reverence",
      "name": "Placeholder REVERENCE",
      "level": "ceremony",
      "category": "ceremony",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for REVERENCE. Real cues come from verified sources.",
        "Placeholder cue 2 for REVERENCE."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-bow",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    }
  ],
  "routines": [
    {
      "id": "strength-stretch",
      "name": "Strength and stretch",
      "targetMinutes": 8,
      "lockedUntilSetup": false,
      "onTopOfPractice": true,
      "parts": [
        {
          "type": "note",
          "text": "Stretch gently. Never force it, never bounce, and never press on your knees. If anything hurts, stop."
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both"
        },
        {
          "type": "exercise",
          "skill": "ph-s1",
          "side": "both"
        },
        {
          "type": "exercise",
          "skill": "ph-s5",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-s2",
          "side": "both"
        },
        {
          "type": "exercise",
          "skill": "ph-s3",
          "side": "both"
        },
        {
          "type": "exercise",
          "skill": "ph-s4",
          "side": "both"
        }
      ]
    },
    {
      "id": "short-barre",
      "name": "Short barre",
      "targetMinutes": 20,
      "lockedUntilSetup": false,
      "parts": [
        {
          "type": "greeting",
          "skill": "ph-greeting",
          "side": "both",
          "reps": 1
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both",
          "reps": 30
        },
        {
          "type": "exercise",
          "skill": "ph-f1",
          "side": "both",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-f6",
          "side": "both",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f3",
          "side": "right-left",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f4",
          "side": "right-left",
          "reps": 32
        },
        {
          "type": "exercise",
          "skill": "ph-f5",
          "side": "right-left",
          "reps": 16
        },
        {
          "type": "note",
          "text": "Time to let go of the barre and come into the middle of your space."
        },
        {
          "type": "exercise",
          "skill": "ph-f8",
          "side": "both",
          "reps": 8
        },
        {
          "type": "freeDance",
          "seconds": 120
        },
        {
          "type": "reverence",
          "skill": "ph-reverence",
          "side": "both",
          "reps": 1
        }
      ]
    },
    {
      "id": "full-barre",
      "name": "Full barre",
      "targetMinutes": 38,
      "lockedUntilSetup": false,
      "parts": [
        {
          "type": "greeting",
          "skill": "ph-greeting",
          "side": "both",
          "reps": 1
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both",
          "reps": 40
        },
        {
          "type": "exercise",
          "skill": "ph-f1",
          "side": "both",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-f3",
          "side": "right-left",
          "reps": 24
        },
        {
          "type": "exercise",
          "skill": "ph-f4",
          "side": "right-left",
          "reps": 32
        },
        {
          "type": "exercise",
          "skill": "ph-f5",
          "side": "right-left",
          "reps": 24
        },
        {
          "type": "exercise",
          "skill": "ph-l2",
          "side": "right-left",
          "reps": 12
        },
        {
          "type": "exercise",
          "skill": "ph-f6",
          "side": "both",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f7",
          "side": "both",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f6e",
          "side": "both",
          "reps": 8
        },
        {
          "type": "note",
          "text": "Time to let go of the barre and come into the middle of your space."
        },
        {
          "type": "exercise",
          "skill": "ph-f8",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l1",
          "side": "right-left",
          "reps": 6
        },
        {
          "type": "freeDance",
          "seconds": 150
        },
        {
          "type": "reverence",
          "skill": "ph-reverence",
          "side": "both",
          "reps": 1
        }
      ]
    },
    {
      "id": "centre",
      "name": "Centre",
      "targetMinutes": 20,
      "lockedUntilSetup": false,
      "parts": [
        {
          "type": "greeting",
          "skill": "ph-greeting",
          "side": "both",
          "reps": 1
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both",
          "reps": 30
        },
        {
          "type": "exercise",
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 2
        },
        {
          "type": "exercise",
          "skill": "ph-f3",
          "side": "right-left",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f4",
          "side": "right-left",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f8",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-f9",
          "side": "right-left",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-f10",
          "side": "right-left",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-l1",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "freeDance",
          "seconds": 150
        },
        {
          "type": "reverence",
          "skill": "ph-reverence",
          "side": "both",
          "reps": 1
        }
      ]
    },
    {
      "id": "jumps-turns",
      "name": "Jumps and turns",
      "targetMinutes": 20,
      "lockedUntilSetup": true,
      "parts": [
        {
          "type": "greeting",
          "skill": "ph-greeting",
          "side": "both",
          "reps": 1
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both",
          "reps": 30
        },
        {
          "type": "exercise",
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 2
        },
        {
          "type": "exercise",
          "skill": "ph-f6",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-f7",
          "side": "both",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-l3",
          "side": "both",
          "reps": 16
        },
        {
          "type": "exercise",
          "skill": "ph-f6e",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l4",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l5",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l9",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l6",
          "side": "right-left",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-l7",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l8",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "freeDance",
          "seconds": 120
        },
        {
          "type": "reverence",
          "skill": "ph-reverence",
          "side": "both",
          "reps": 1
        }
      ]
    },
    {
      "id": "learn-combination",
      "name": "Learn a combination in sections",
      "targetMinutes": 12,
      "lockedUntilSetup": false,
      "parts": [
        {
          "type": "greeting",
          "skill": "ph-greeting",
          "side": "both",
          "reps": 1
        },
        {
          "type": "exercise",
          "skill": "ph-warmup",
          "side": "both",
          "reps": 30
        },
        {
          "type": "exercise",
          "skill": "ph-combo",
          "side": "both",
          "reps": 2,
          "sections": [
            8,
            8,
            8,
            8
          ]
        },
        {
          "type": "freeDance",
          "seconds": 120
        },
        {
          "type": "reverence",
          "skill": "ph-reverence",
          "side": "both",
          "reps": 1
        }
      ]
    }
  ],
  "placementCheckpoint": {
    "text": "Check your arms, ribs and hips, then your shoulders and knees.",
    "categories": [
      "barre",
      "centre",
      "practice"
    ],
    "from": "His teacher's report, December 2026 (passed on by a grown-up). Check the wording in the content chat."
  },
  "sectionWords": {
    "mark": "Mark it: small, thinking about your placement.",
    "do": "Now dance it.",
    "join": "Join it to the sections before.",
    "from": "His teacher's report, December 2026 (practise new combinations in small sections, marked, then join them). Check the wording in the content chat."
  },
  "lessonOrder": {
    "source": "Vaganova, Introductory: Construction of the lesson",
    "barre": [
      "pliés (start in 1st)",
      "battements tendus",
      "tendus jetés (dégagés)",
      "rond de jambe par terre",
      "battements fondus",
      "battements frappés",
      "rond de jambe en l'air",
      "petits battements",
      "développés",
      "grands battements jetés"
    ],
    "centre": [
      "simple barre combinations repeated in the centre",
      "port de bras",
      "easy adagio (for stability)",
      "small jumps: sautés, changement, échappé",
      "assemblé",
      "glissade, pas jeté",
      "beats (royale, entrechat) after échappé and assemblé",
      "turns: soutenu, half-turns, then pirouettes"
    ],
    "rules": [
      "In lower grades, repeat one step many times rather than many combinations (one step eight times beats several short combinations).",
      "Vary the music between 4/4 and 2/4 so practice isn't mechanical.",
      "A step goes into a combination only once it is mastered.",
      "Adagio starts easy and short, to build stability."
    ]
  },
  "_batchNotes": {
    "batch1": {
      "_readme": "Batch 1, Vaganova-first. Live: Standing well, Pliés, Tendus, Relevés. Dégagés now live (Vaganova + Cecchetti). Arms and port de bras now live (Vaganova + Cecchetti). Draft: Temps lié. Replace placeholders by matching the slot. 'safety' entries: show before the exercise and in the grown-ups' notes. Run node tools/check-content.js afterwards.",
      "_figureNotes": "Grand plié: heels stay down until near the bottom, lift softly, and come down early on the way up (Vaganova first; SAB agrees). Demi-plié: heels never lift. Tendu: legs stay straight (no hipDrop), only the working foot moves; the figure shows the side tendu because it faces him. The hipDrop for the demi-plié should stay small enough that the knees look over the toes. Adjust the magnitudes to look right; keep the timing and the heel behaviour. Port de bras: the 'arms' key takes prep, first, second or third (Vaganova fig. 25); if the figure renderer has no arm poses yet, add them: prep = low rounded in front of the thighs; first = rounded at diaphragm height; second = open to the sides, slightly in front and below shoulder; third = rounded above and slightly in front of the head. Shoulders never move.",
      "sourceRanking": "Vaganova is the number-one source for how each step is done; Cecchetti second; other accepted schools support. Where they differ, the Vaganova version is used, or the cue is left out. His school's own guidance (report card, reply) decides what he practises.",
      "vaganovaForLater": [
        {
          "for": "Pirouettes (turns batch)",
          "ref": "Vaganova pp. ~107–108, Temps relevé (petit and grand), fig. 46",
          "points": [
            "From 5th, demi-plié with the working foot sur le cou-de-pied; rise on half-toe on the supporting leg as the working leg opens to 2nd at 45° (petit) or 90° from the knee (grand).",
            "The thigh stays still; only the lower leg moves, from the knee down.",
            "Freedom of the lower leg is the foundation for learning turns, because the body stays out of it.",
            "Arms: the arm on the working side bent in 1st opens to 2nd with the leg; the other arm stays in 2nd."
          ]
        },
        {
          "for": "Adagio and poses (Level 2)",
          "ref": "Vaganova Ch. IV, Port de bras 3rd–6th (figs 28–31) and arms in exercises",
          "points": [
            "Arms stay low in small poses; only large poses go to full height, so the arms don't overshadow the feet.",
            "After a développé in 2nd at 90° with arms in 2nd, lower the arms first, then the leg finishes with them.",
            "Port de bras 3rd: forward and back bend, 4 counts, head stays with the arms, spine straight.",
            "Grand port de bras (6th) is the preparation for grande pirouette; later."
          ]
        },
        {
          "for": "Pirouettes (turns batch)",
          "ref": "Vaganova Ch. IV, Port de bras, end",
          "points": [
            "En dehors: the arm comes forward from 2nd through 3rd into the preparation pose while the other opens to 2nd.",
            "En dedans: the rounded arm comes into 1st with a wide circling movement, the other stays in 2nd."
          ]
        }
      ]
    },
    "batch2": {
      "_readme": "Batch 2, Vaganova-first. Rond de jambe à terre is live (Vaganova + Cecchetti); all other skills are 'draft' until a second accepted source is added (more sources are being found). 'checks' measure ids that don't exist yet should be implemented or treated as cue-only; never block a skill on a missing measure. Run node tools/check-content.js afterwards."
    }
  },
  "batch3": {
    "_readme": "Daily strength and stretch. Live with parent-set content (_parentSet true, no accepted source): Plank, Pointing and flexing. Draft: Warm-up, Butterfly, Frog, Seated forward fold (IADMS gives hold time and safety rules but not how to do each one). Routine: warm-up (or normal practice) first; held stretches only when warm, never before practice.",
    "routineNote": "Order follows IADMS: warm first; held stretches after practice or at the end of the day, not before class."
  }
};
