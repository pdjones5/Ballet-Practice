/* Ballet Practice: the skill library. ONE editable data file; no code changes needed to add or fix a skill.
 *
 * EVERYTHING HERE IS A PLACEHOLDER (December 13, 2026; strength, stretch and combination slots added December 17). No real ballet instruction is written here yet.
 * Levels carry their own readinessCriteria (ticked by a grown-up, together with every skill's).
 * Verified content comes from the separate content chat, in the format described in docs/CONTENT-FORMAT.md.
 * Check this file after any edit with:  node tools/check-content.js
 *
 * A skill is live only when status is "live", placeholder is false, and it has two or more sources with
 * "accepted": true (marked Yes in docs/SOURCE-CHECKLIST.md). Otherwise it is a draft and the app hides it
 * unless a grown-up turns on Preview.
 */
window.BALLET_CONTENT = {
  "version": "0.3.0-placeholder",
  "levels": [
    {
      "id": "foundation",
      "name": "Foundation",
      "description": "Placeholder description: what he learned last year.",
      "readinessCriteria": [
        "Placeholder level criterion 1 for Foundation.",
        "Placeholder level criterion 2 for Foundation."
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
    }
  },
  "skills": [
    {
      "id": "ph-f1",
      "placeholder": true,
      "slot": "Posture and posted spine at the barre",
      "name": "Placeholder F1",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for F1. Real cues come from verified sources.",
        "Placeholder cue 2 for F1."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F1.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F1."
      ],
      "selfChecks": [
        "Placeholder question 1 for F1?",
        "Placeholder question 2 for F1?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F1."
      ],
      "checks": [
        {
          "measure": "torso-upright",
          "view": "side",
          "status": "pending"
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-f2",
      "placeholder": true,
      "slot": "Demi-plié and grand plié",
      "name": "Placeholder F2",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Placeholder cue 1 for F2. Real cues come from verified sources.",
        "Placeholder cue 2 for F2."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F2.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F2."
      ],
      "selfChecks": [
        "Placeholder question 1 for F2?",
        "Placeholder question 2 for F2?"
      ],
      "tempo": {
        "bpm": 66,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-bend",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F2."
      ],
      "checks": [
        {
          "measure": "plie-count-and-tempo",
          "view": "front or side",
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
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-f3",
      "placeholder": true,
      "slot": "Battement tendu (front and side)",
      "name": "Placeholder F3",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Placeholder cue 1 for F3. Real cues come from verified sources.",
        "Placeholder cue 2 for F3."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F3.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F3."
      ],
      "selfChecks": [
        "Placeholder question 1 for F3?",
        "Placeholder question 2 for F3?"
      ],
      "tempo": {
        "bpm": 84,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-slide",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F3."
      ],
      "checks": [
        {
          "measure": "tendu-checks",
          "view": "side",
          "status": "pending"
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-f4",
      "placeholder": true,
      "slot": "Dégagé à la seconde",
      "name": "Placeholder F4",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3"
      ],
      "cues": [
        "Placeholder cue 1 for F4. Real cues come from verified sources.",
        "Placeholder cue 2 for F4."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F4.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F4."
      ],
      "selfChecks": [
        "Placeholder question 1 for F4?",
        "Placeholder question 2 for F4?"
      ],
      "tempo": {
        "bpm": 96,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-slide",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F4."
      ],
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
      "id": "ph-f5",
      "placeholder": true,
      "slot": "Rond de jambe à terre",
      "name": "Placeholder F5",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3"
      ],
      "cues": [
        "Placeholder cue 1 for F5. Real cues come from verified sources.",
        "Placeholder cue 2 for F5."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F5.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F5."
      ],
      "selfChecks": [
        "Placeholder question 1 for F5?",
        "Placeholder question 2 for F5?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-slide",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F5."
      ],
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
      "id": "ph-f6",
      "placeholder": true,
      "slot": "Relevé and échappé facing the barre",
      "name": "Placeholder F6",
      "level": "foundation",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f2"
      ],
      "cues": [
        "Placeholder cue 1 for F6. Real cues come from verified sources.",
        "Placeholder cue 2 for F6."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F6.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F6."
      ],
      "selfChecks": [
        "Placeholder question 1 for F6?",
        "Placeholder question 2 for F6?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-rise",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F6."
      ],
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
      "id": "ph-f7",
      "placeholder": true,
      "slot": "Small sautés facing the barre",
      "name": "Placeholder F7",
      "level": "foundation",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f2"
      ],
      "cues": [
        "Placeholder cue 1 for F7. Real cues come from verified sources.",
        "Placeholder cue 2 for F7."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F7.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F7."
      ],
      "selfChecks": [
        "Placeholder question 1 for F7?",
        "Placeholder question 2 for F7?"
      ],
      "tempo": {
        "bpm": 100,
        "counts": 4,
        "note": "placeholder tempo"
      },
      "figure": "ph-hop",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F7."
      ],
      "checks": [
        {
          "measure": "landing-knee-bend",
          "view": "side",
          "status": "pending (leg-agnostic)"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-f8",
      "placeholder": true,
      "slot": "Port de bras (1st and 3rd, no allongé)",
      "name": "Placeholder F8",
      "level": "foundation",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f1"
      ],
      "cues": [
        "Placeholder cue 1 for F8. Real cues come from verified sources.",
        "Placeholder cue 2 for F8."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F8.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F8."
      ],
      "selfChecks": [
        "Placeholder question 1 for F8?",
        "Placeholder question 2 for F8?"
      ],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-arms",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F8."
      ],
      "checks": [
        {
          "measure": "arm-height-evenness",
          "view": "front",
          "status": "pending (new, Stage 3)"
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-f9",
      "placeholder": true,
      "slot": "Temps lié",
      "name": "Placeholder F9",
      "level": "foundation",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f8"
      ],
      "cues": [
        "Placeholder cue 1 for F9. Real cues come from verified sources.",
        "Placeholder cue 2 for F9."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F9.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F9."
      ],
      "selfChecks": [
        "Placeholder question 1 for F9?",
        "Placeholder question 2 for F9?"
      ],
      "tempo": {
        "bpm": 66,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-sway",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F9."
      ],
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
      "id": "ph-f10",
      "placeholder": true,
      "slot": "Tendu with weight change (croisé)",
      "name": "Placeholder F10",
      "level": "foundation",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f3"
      ],
      "cues": [
        "Placeholder cue 1 for F10. Real cues come from verified sources.",
        "Placeholder cue 2 for F10."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for F10.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for F10."
      ],
      "selfChecks": [
        "Placeholder question 1 for F10?",
        "Placeholder question 2 for F10?"
      ],
      "tempo": {
        "bpm": 80,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-slide",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for F10."
      ],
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
      "id": "ph-l1",
      "placeholder": true,
      "slot": "Adagio",
      "name": "Placeholder L1",
      "level": "level2",
      "category": "centre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f2",
        "ph-f3"
      ],
      "cues": [
        "Placeholder cue 1 for L1. Real cues come from verified sources.",
        "Placeholder cue 2 for L1."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L1.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L1."
      ],
      "selfChecks": [
        "Placeholder question 1 for L1?",
        "Placeholder question 2 for L1?"
      ],
      "tempo": {
        "bpm": 54,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-leglift",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L1."
      ],
      "checks": [
        {
          "measure": "adagio-balance",
          "view": "side",
          "status": "pending"
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l2",
      "placeholder": true,
      "slot": "Fondu",
      "name": "Placeholder L2",
      "level": "level2",
      "category": "barre",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [
        "ph-f2"
      ],
      "cues": [
        "Placeholder cue 1 for L2. Real cues come from verified sources.",
        "Placeholder cue 2 for L2."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L2.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L2."
      ],
      "selfChecks": [
        "Placeholder question 1 for L2?",
        "Placeholder question 2 for L2?"
      ],
      "tempo": {
        "bpm": 66,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-leglift",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L2."
      ],
      "checks": [
        {
          "measure": "near-leg-bend-and-stretch",
          "view": "front or side",
          "status": "front works in tests (Dec 16, more-bent knee); side to test"
        },
        {
          "measure": "placement-hold",
          "view": "front or side",
          "status": "new Dec 17: start vs middle vs end; to test"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l3",
      "placeholder": true,
      "slot": "Changement (including Italian changement)",
      "name": "Placeholder L3",
      "level": "level2",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f7"
      ],
      "cues": [
        "Placeholder cue 1 for L3. Real cues come from verified sources.",
        "Placeholder cue 2 for L3."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L3.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L3."
      ],
      "selfChecks": [
        "Placeholder question 1 for L3?",
        "Placeholder question 2 for L3?"
      ],
      "tempo": {
        "bpm": 100,
        "counts": 4,
        "note": "placeholder tempo"
      },
      "figure": "ph-hop",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L3."
      ],
      "checks": [
        {
          "measure": "landing-knee-bend",
          "view": "side",
          "status": "pending (clip6)"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l4",
      "placeholder": true,
      "slot": "Petite allegro jumps",
      "name": "Placeholder L4",
      "level": "level2",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f7"
      ],
      "cues": [
        "Placeholder cue 1 for L4. Real cues come from verified sources.",
        "Placeholder cue 2 for L4."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L4.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L4."
      ],
      "selfChecks": [
        "Placeholder question 1 for L4?",
        "Placeholder question 2 for L4?"
      ],
      "tempo": {
        "bpm": 108,
        "counts": 4,
        "note": "placeholder tempo"
      },
      "figure": "ph-hop",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L4."
      ],
      "checks": [
        {
          "measure": "landing-knee-bend",
          "view": "side",
          "status": "pending"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l5",
      "placeholder": true,
      "slot": "Glissade",
      "name": "Placeholder L5",
      "level": "level2",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f7"
      ],
      "cues": [
        "Placeholder cue 1 for L5. Real cues come from verified sources.",
        "Placeholder cue 2 for L5."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L5.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L5."
      ],
      "selfChecks": [
        "Placeholder question 1 for L5?",
        "Placeholder question 2 for L5?"
      ],
      "tempo": {
        "bpm": 100,
        "counts": 4,
        "note": "placeholder tempo"
      },
      "figure": "ph-hop",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L5."
      ],
      "checks": [
        {
          "measure": "landing-knee-bend",
          "view": "side",
          "status": "pending"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l6",
      "placeholder": true,
      "slot": "Pirouette",
      "name": "Placeholder L6",
      "level": "level2",
      "category": "turn",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-f6"
      ],
      "cues": [
        "Placeholder cue 1 for L6. Real cues come from verified sources.",
        "Placeholder cue 2 for L6."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L6.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L6."
      ],
      "selfChecks": [
        "Placeholder question 1 for L6?",
        "Placeholder question 2 for L6?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-turn",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L6."
      ],
      "checks": [
        {
          "measure": "start-position",
          "view": "front",
          "status": "pending"
        },
        {
          "measure": "finish-balance",
          "view": "front",
          "status": "pending"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l7",
      "placeholder": true,
      "slot": "Piqué turns",
      "name": "Placeholder L7",
      "level": "level2",
      "category": "turn",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l6"
      ],
      "cues": [
        "Placeholder cue 1 for L7. Real cues come from verified sources.",
        "Placeholder cue 2 for L7."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L7.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L7."
      ],
      "selfChecks": [
        "Placeholder question 1 for L7?",
        "Placeholder question 2 for L7?"
      ],
      "tempo": {
        "bpm": 72,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-turn",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L7."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "",
          "status": "the app cannot judge this from video"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l8",
      "placeholder": true,
      "slot": "Chaîné turns",
      "name": "Placeholder L8",
      "level": "level2",
      "category": "turn",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l6"
      ],
      "cues": [
        "Placeholder cue 1 for L8. Real cues come from verified sources.",
        "Placeholder cue 2 for L8."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L8.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L8."
      ],
      "selfChecks": [
        "Placeholder question 1 for L8?",
        "Placeholder question 2 for L8?"
      ],
      "tempo": {
        "bpm": 80,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-turn",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L8."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "",
          "status": "the app cannot judge this from video"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-l9",
      "placeholder": true,
      "slot": "Royale and entrechat",
      "name": "Placeholder L9",
      "level": "level2",
      "category": "jump",
      "status": "draft",
      "lockedUntilSetup": true,
      "prerequisites": [
        "ph-l3"
      ],
      "cues": [
        "Placeholder cue 1 for L9. Real cues come from verified sources.",
        "Placeholder cue 2 for L9."
      ],
      "commonMistakes": [
        {
          "mistake": "Placeholder mistake for L9.",
          "fix": "Placeholder fix."
        }
      ],
      "bodyCheckpoints": [
        "Placeholder checkpoint for L9."
      ],
      "selfChecks": [
        "Placeholder question 1 for L9?",
        "Placeholder question 2 for L9?"
      ],
      "tempo": {
        "bpm": 100,
        "counts": 4,
        "note": "placeholder tempo"
      },
      "figure": "ph-hop",
      "demoRef": null,
      "readinessCriteria": [
        "Placeholder readiness criterion for L9."
      ],
      "checks": [
        {
          "measure": "cues-only",
          "view": "",
          "status": "the app cannot judge this from video"
        }
      ],
      "sources": []
    },
    {
      "id": "ph-s1",
      "placeholder": true,
      "slot": "Plank (core strength)",
      "name": "Placeholder S1",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for S1. Real cues come from verified sources.",
        "Placeholder cue 2 for S1."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder: hold times only from sources"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    },
    {
      "id": "ph-s2",
      "placeholder": true,
      "slot": "Butterfly stretch (hips)",
      "name": "Placeholder S2",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for S2. Real cues come from verified sources.",
        "Placeholder cue 2 for S2."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder: hold times only from sources"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    },
    {
      "id": "ph-s3",
      "placeholder": true,
      "slot": "Frog stretch (hips)",
      "name": "Placeholder S3",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for S3. Real cues come from verified sources.",
        "Placeholder cue 2 for S3."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder: hold times only from sources"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    },
    {
      "id": "ph-s4",
      "placeholder": true,
      "slot": "Seated forward fold (hamstrings)",
      "name": "Placeholder S4",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for S4. Real cues come from verified sources.",
        "Placeholder cue 2 for S4."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder: hold times only from sources"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
    },
    {
      "id": "ph-s5",
      "placeholder": true,
      "slot": "Pointing and flexing (feet and ankles)",
      "name": "Placeholder S5",
      "level": "conditioning",
      "category": "conditioning",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for S5. Real cues come from verified sources.",
        "Placeholder cue 2 for S5."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 60,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-still",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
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
      "placeholder": true,
      "slot": "Warm-up",
      "name": "Placeholder WARMUP",
      "level": "warmup",
      "category": "warmup",
      "status": "draft",
      "lockedUntilSetup": false,
      "prerequisites": [],
      "cues": [
        "Placeholder cue 1 for WARMUP. Real cues come from verified sources.",
        "Placeholder cue 2 for WARMUP."
      ],
      "commonMistakes": [],
      "bodyCheckpoints": [],
      "selfChecks": [],
      "tempo": {
        "bpm": 80,
        "counts": 8,
        "note": "placeholder tempo"
      },
      "figure": "ph-sway",
      "demoRef": null,
      "readinessCriteria": [],
      "checks": [],
      "sources": []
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
          "side": "both",
          "reps": 20
        },
        {
          "type": "exercise",
          "skill": "ph-s1",
          "side": "both",
          "reps": 4
        },
        {
          "type": "exercise",
          "skill": "ph-s2",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-s3",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-s4",
          "side": "both",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-s5",
          "side": "right-left",
          "reps": 6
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
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 8,
          "bpm": 50,
          "tempoNote": "slow (placeholder tempo)"
        },
        {
          "type": "exercise",
          "skill": "ph-f6",
          "side": "both",
          "reps": 10,
          "bpm": 50,
          "tempoNote": "slow (placeholder tempo)"
        },
        {
          "type": "exercise",
          "skill": "ph-f1",
          "side": "both",
          "reps": 7
        },
        {
          "type": "exercise",
          "skill": "ph-f3",
          "side": "right-left",
          "reps": 12
        },
        {
          "type": "exercise",
          "skill": "ph-f4",
          "side": "right-left",
          "reps": 11
        },
        {
          "type": "exercise",
          "skill": "ph-f5",
          "side": "right-left",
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
          "reps": 11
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
          "reps": 11
        },
        {
          "type": "exercise",
          "skill": "ph-f2",
          "side": "right-left",
          "reps": 18
        },
        {
          "type": "exercise",
          "skill": "ph-f3",
          "side": "right-left",
          "reps": 23
        },
        {
          "type": "exercise",
          "skill": "ph-f4",
          "side": "right-left",
          "reps": 17
        },
        {
          "type": "exercise",
          "skill": "ph-f5",
          "side": "right-left",
          "reps": 13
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
          "reps": 22
        },
        {
          "type": "exercise",
          "skill": "ph-f7",
          "side": "both",
          "reps": 36
        },
        {
          "type": "note",
          "text": "Time to let go of the barre and come into the middle of your space."
        },
        {
          "type": "exercise",
          "skill": "ph-f8",
          "side": "both",
          "reps": 14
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
          "skill": "ph-f8",
          "side": "both",
          "reps": 18
        },
        {
          "type": "exercise",
          "skill": "ph-f9",
          "side": "right-left",
          "reps": 10
        },
        {
          "type": "exercise",
          "skill": "ph-f10",
          "side": "right-left",
          "reps": 14
        },
        {
          "type": "exercise",
          "skill": "ph-l1",
          "side": "right-left",
          "reps": 11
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
          "skill": "ph-f7",
          "side": "both",
          "reps": 36
        },
        {
          "type": "exercise",
          "skill": "ph-l3",
          "side": "both",
          "reps": 36
        },
        {
          "type": "exercise",
          "skill": "ph-l4",
          "side": "both",
          "reps": 40
        },
        {
          "type": "exercise",
          "skill": "ph-l5",
          "side": "right-left",
          "reps": 17
        },
        {
          "type": "exercise",
          "skill": "ph-l6",
          "side": "right-left",
          "reps": 8
        },
        {
          "type": "exercise",
          "skill": "ph-l7",
          "side": "right-left",
          "reps": 6
        },
        {
          "type": "exercise",
          "skill": "ph-l8",
          "side": "right-left",
          "reps": 7
        },
        {
          "type": "exercise",
          "skill": "ph-l9",
          "side": "both",
          "reps": 24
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
    "text": "Check your arms, ribs and hips, then shoulders and knees.",
    "from": "His teacher's report, December 2026 (passed on by a grown-up). Check the wording in the content chat.",
    "categories": [
      "barre",
      "centre",
      "practice"
    ]
  },
  "sectionWords": {
    "mark": "Mark it: small, thinking about your placement.",
    "do": "Now dance it.",
    "join": "Join it to the sections before.",
    "from": "His teacher's report, December 2026 (practise new combinations in small sections, marked, then join them). Check the wording in the content chat."
  }
};
