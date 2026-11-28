/* AngolOn Level Test V2 — approved 80-item Quick Test source baseline.
 * Production audio conformance is applied separately in content-v2-completion.js
 * so this approved baseline remains inspectable and unchanged.
 */
const ANGOLON_CONFIG = Object.freeze({
  "version": "2.4-final-candidate",
  "storageKey": "angolon.level.test.v2.final-candidate",
  "speechifyProduction": true,
  "shortClipVoice": "Chrisler/Chris recorded voice",
  "longFormVoice": "Speechify",
  "quickMainTasks": 12,
  "audioAssetsReady": "all-runtime-listening-items"
});
const RANKS = Object.freeze({
  "A1": "Explorer",
  "A2": "Traveler",
  "B1": "Pathfinder",
  "B2": "Ranger",
  "C1": "Guide",
  "C2": "Master"
});
const GATEWAY_ITEMS = Object.freeze([
  {
    "id": "GW-01-A1-VISUAL-LOCATION",
    "stage": "gateway",
    "rankSignal": "A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Alex is standing next to the tower.",
    "audioAsset": "audio/chris/A1.m4a",
    "imageAssets": [],
    "prompt": "Choose the picture.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Alex standing beside the Tower of Torkvara.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "Alex inside a small house.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "Alex running through the forest.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "Alex sitting beside a river.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-02-A1A2-NAME",
    "stage": "gateway",
    "rankSignal": "A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Hi! What's your name?",
    "audioAsset": "audio/chris/G2.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "I live in Torkvara.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "I'm Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "My name is Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-03-A2-NEED-HUNGER",
    "stage": "gateway",
    "rankSignal": "A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "I'm really hungry. I haven't eaten anything today.",
    "audioAsset": "audio/chris/G3.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler say to help?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "There's a café near here.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "You should go to bed because you're tired.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "Let's get something to eat.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "Do you want a sandwich?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-04-A2B1-LATE-BUS",
    "stage": "gateway",
    "rankSignal": "B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Sorry I'm late. I missed the bus, so I had to walk.",
    "audioAsset": "audio/chris/G4.m4a",
    "imageAssets": [],
    "prompt": "What could Alex naturally say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Was it a long walk?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "Do you usually take that bus?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "Great! The bus arrived early.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "That's okay. I'm glad you're here.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-05-B1-BUS-WAIT",
    "stage": "gateway",
    "rankSignal": "B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Alex: I've been waiting for the bus for almost an hour. Chrisler: Really? That's terrible. I hope it comes soon.",
    "audioAsset": "audio/chris/G5.m4a",
    "imageAssets": [],
    "prompt": "What could Alex naturally say next?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Yeah, I hope so.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "Maybe I'll just walk home.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "The bus is already here, so I was not waiting.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "Thanks. Me too.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-06-B2-EXAM-PLANS",
    "stage": "gateway",
    "rankSignal": "B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Alex: I said I'd come tonight, but I have an exam tomorrow and I still have a lot to study. Chrisler: No problem. We can do it another time.",
    "audioAsset": "audio/chris/G6.m4a",
    "imageAssets": [],
    "prompt": "What could Alex naturally say next?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Thanks for understanding.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "Maybe we can meet this weekend.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "I'll let you know when I'm free.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "No, I don't have anything to study.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-07-C1-HESITATION",
    "stage": "gateway",
    "rankSignal": "C1",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Listening",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "audio",
    "stimulusText": "Oman: Are you coming with us? Chrisler: I said I would, but after what happened yesterday, I'm not so sure anymore. Oman: I understand. You don't have to decide right now.",
    "audioAsset": "audio/chris/G7.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler naturally say next?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "No. I already decided that I definitely want to go.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "Thanks. I need some time to think.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "I appreciate that.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "I'll tell you when I've made up my mind.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": true
  },
  {
    "id": "GW-08-C2-SHOULD-VS-CAN",
    "stage": "gateway",
    "rankSignal": "C2",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Reading",
    "functionalCluster": "Gateway functional comprehension",
    "stimulusType": "text",
    "stimulusText": "Chrisler: I don't object to the idea itself. What concerns me is the assumption that because something can be done efficiently, it should automatically be done. Oman: So you're questioning the decision, not whether it's technically possible?",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "That's essentially what I mean.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "B",
        "text": "No. I'm saying it isn't technically possible.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": ""
      },
      {
        "id": "C",
        "text": "Exactly. Those are two different questions.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      },
      {
        "id": "D",
        "text": "Yes. I'm asking whether we should do it, not whether we can.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": ""
      }
    ],
    "feedbackCorrect": "Yes — that response fits naturally.",
    "feedbackIncorrect": "Focus on what the speaker actually means.",
    "routingWeight": 1,
    "boundaryRole": "gateway",
    "accessibilityText": "",
    "sourceReference": "V2 Gateway Task Specification",
    "audioReady": false
  }
]);
const QUICK_ITEMS = Object.freeze([
  {
    "id": "QT-A1-R01",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "text",
    "stimulusText": "The door is open.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Choose the matching meaning.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The door is not closed.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands open."
      },
      {
        "id": "B",
        "text": "The door is closed.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses open/closed."
      },
      {
        "id": "C",
        "text": "The window is open.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong object."
      },
      {
        "id": "D",
        "text": "Someone is knocking on the door.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Adds unsupported action."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R02",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"Hello!\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Goodbye!",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Responds with departure rather than greeting."
      },
      {
        "id": "B",
        "text": "Hi!",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural greeting."
      },
      {
        "id": "C",
        "text": "Hello!",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural greeting."
      },
      {
        "id": "D",
        "text": "Hey!",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural greeting."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R03",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "text",
    "stimulusText": "The book is under the table.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Where is the book?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Next to the door.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong location."
      },
      {
        "id": "B",
        "text": "In Alex's bag.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong location."
      },
      {
        "id": "C",
        "text": "Under the table.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct location."
      },
      {
        "id": "D",
        "text": "On the table.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands position."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R04",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"Are you tired?\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Yes, I am.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      },
      {
        "id": "B",
        "text": "No, I'm not.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      },
      {
        "id": "C",
        "text": "I'm from Novara.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Answers a different question."
      },
      {
        "id": "D",
        "text": "Yes.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R05",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "text",
    "stimulusText": "Alex has a red bag.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Which statement is true?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Alex has a red hat.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong object."
      },
      {
        "id": "B",
        "text": "Alex's bag is blue.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong color."
      },
      {
        "id": "C",
        "text": "Chrisler has a red bag.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong person."
      },
      {
        "id": "D",
        "text": "Alex's bag is red.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct color/object."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R06",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Practical action",
    "stimulusType": "text",
    "stimulusText": "A sign says: \"STOP.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What should Alex do?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Stop.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands instruction."
      },
      {
        "id": "B",
        "text": "Keep running.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite action."
      },
      {
        "id": "C",
        "text": "Sit down.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action."
      },
      {
        "id": "D",
        "text": "Open the door.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R07",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "text",
    "stimulusText": "There are three apples on the table.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "How many apples are there?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "There are three books.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong object."
      },
      {
        "id": "B",
        "text": "Three.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct number."
      },
      {
        "id": "C",
        "text": "Two.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong number."
      },
      {
        "id": "D",
        "text": "Four.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong number."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-R08",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"Thank you.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "That's okay.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "B",
        "text": "What's your name?",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Unrelated question."
      },
      {
        "id": "C",
        "text": "You're welcome.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "D",
        "text": "No problem.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A1-L01",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Visual match",
    "stimulusType": "audio",
    "stimulusText": "Alex is standing next to the tower.",
    "audioAsset": "audio/chris/A1.m4a",
    "imageAssets": [],
    "prompt": "Choose the matching picture.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Alex running in the forest.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action/location."
      },
      {
        "id": "B",
        "text": "Chrisler beside the tower.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong person."
      },
      {
        "id": "C",
        "text": "Alex beside the tower.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct person/location."
      },
      {
        "id": "D",
        "text": "Alex inside a house.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong location."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L02",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Visual match",
    "stimulusType": "audio",
    "stimulusText": "The cat is on the chair.",
    "audioAsset": "audio/chris/A2.m4a",
    "imageAssets": [],
    "prompt": "Choose the matching picture.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Cat under chair.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong position."
      },
      {
        "id": "B",
        "text": "Dog on chair.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong animal."
      },
      {
        "id": "C",
        "text": "Cat on table.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong object."
      },
      {
        "id": "D",
        "text": "Cat on chair.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L03",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Practical action",
    "stimulusType": "audio",
    "stimulusText": "Please sit here.",
    "audioAsset": "audio/chris/A3.m4a",
    "imageAssets": [],
    "prompt": "What should Alex do?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Sit in the indicated place.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct instruction."
      },
      {
        "id": "B",
        "text": "Stand by the door.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action."
      },
      {
        "id": "C",
        "text": "Pick up a book.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action."
      },
      {
        "id": "D",
        "text": "Leave the room.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L04",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"What is your name?\"",
    "audioAsset": "audio/chris/A4.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "I'm thirteen.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Answers age, not name."
      },
      {
        "id": "B",
        "text": "I'm Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      },
      {
        "id": "C",
        "text": "My name is Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      },
      {
        "id": "D",
        "text": "Alex.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid answer."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L05",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Visual match",
    "stimulusType": "audio",
    "stimulusText": "Alex is walking to the castle.",
    "audioAsset": "audio/chris/A5.m4a",
    "imageAssets": [],
    "prompt": "Choose the matching picture.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Oman walking to the castle.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong person."
      },
      {
        "id": "B",
        "text": "Alex walking toward the castle.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Alex walking away from the castle.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong direction."
      },
      {
        "id": "D",
        "text": "Alex sitting at home.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong action/place."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L06",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "audio",
    "stimulusText": "It is ten o’clock.",
    "audioAsset": "audio/chris/A6.m4a",
    "imageAssets": [],
    "prompt": "Choose the correct clock.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "10:30.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time."
      },
      {
        "id": "B",
        "text": "12:00.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time."
      },
      {
        "id": "C",
        "text": "10:00.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct time."
      },
      {
        "id": "D",
        "text": "2:00.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L07",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I am hungry.\"",
    "audioAsset": "audio/chris/A7.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Let's eat something.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Responds to hunger."
      },
      {
        "id": "B",
        "text": "Do you want to sleep?",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Treats hunger as tiredness."
      },
      {
        "id": "C",
        "text": "Put on your jacket.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Responds to cold, not hunger."
      },
      {
        "id": "D",
        "text": "Do you want some food?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Responds to hunger."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A1-L08",
    "stage": "quick",
    "rankSignal": "Explorer/A1",
    "cefrSignal": "A1",
    "band": "A1",
    "section": "Listening",
    "functionalCluster": "Concrete comprehension",
    "stimulusType": "audio",
    "stimulusText": "The blue key is on the desk.",
    "audioAsset": "audio/chris/A8.m4a",
    "imageAssets": [],
    "prompt": "Choose the matching picture.",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Blue key on desk.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "Red key on desk.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong color."
      },
      {
        "id": "C",
        "text": "Blue key under desk.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong position."
      },
      {
        "id": "D",
        "text": "Blue book on desk.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong object."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-R01",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Connected meaning",
    "stimulusType": "text",
    "stimulusText": "Alex gets up at seven every school day. He eats breakfast and takes the bus to school.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "How does Alex usually go to school?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "By bus.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct routine."
      },
      {
        "id": "B",
        "text": "By train.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong transport."
      },
      {
        "id": "C",
        "text": "He walks every day.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts passage."
      },
      {
        "id": "D",
        "text": "His father drives him.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents detail."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R02",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Alex: \"I can’t find my phone.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "I'm glad you sold it.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands lost item."
      },
      {
        "id": "B",
        "text": "I'll help you look for it.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural help."
      },
      {
        "id": "C",
        "text": "Where did you use it last?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural help."
      },
      {
        "id": "D",
        "text": "Maybe it's in your bag.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural suggestion."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R03",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Intention and reason",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I can’t meet tonight. I have to work late.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "That's fine.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands cancellation."
      },
      {
        "id": "B",
        "text": "Great, I'll see you tonight at seven.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores cancellation."
      },
      {
        "id": "C",
        "text": "No problem. Maybe tomorrow.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands cancellation."
      },
      {
        "id": "D",
        "text": "Okay. Let me know when you're free.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands cancellation."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R04",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Connected meaning",
    "stimulusType": "text",
    "stimulusText": "Yesterday Alex went to the market with Oman. They bought bread and fruit, then walked home.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What did they buy?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Books and pencils.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong items."
      },
      {
        "id": "B",
        "text": "Bus tickets.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents detail."
      },
      {
        "id": "C",
        "text": "They bought nothing.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses explicit event."
      },
      {
        "id": "D",
        "text": "Bread and fruit.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R05",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Alex: \"It’s very cold in here.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Do you want my jacket?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "B",
        "text": "Let's move somewhere warmer.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "C",
        "text": "I'll turn on the fan.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Would make the problem worse; misunderstands cold."
      },
      {
        "id": "D",
        "text": "I'll close the window.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R06",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Practical action",
    "stimulusType": "text",
    "stimulusText": "The message says: \"The shop closes at six.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Alex arrives at 6:30. What is most likely true?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The shop is closed.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands closing time."
      },
      {
        "id": "B",
        "text": "The shop has just opened.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses meaning."
      },
      {
        "id": "C",
        "text": "The shop closes at seven.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Changes time."
      },
      {
        "id": "D",
        "text": "Alex arrived before closing.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands time relation."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R07",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Connected meaning",
    "stimulusType": "text",
    "stimulusText": "Oman missed the bus, so he called his brother and asked for a ride.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Why did Oman call his brother?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He wanted to buy a bus.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands situation."
      },
      {
        "id": "B",
        "text": "He needed help getting somewhere.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct practical reason."
      },
      {
        "id": "C",
        "text": "He wanted his brother to give him a ride.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct reason."
      },
      {
        "id": "D",
        "text": "He wanted to tell him the bus was early.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts passage."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-R08",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"Would you like some tea?\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Sure, thanks.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid acceptance."
      },
      {
        "id": "B",
        "text": "I drank tea yesterday.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Does not answer offer."
      },
      {
        "id": "C",
        "text": "Yes, please.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid acceptance."
      },
      {
        "id": "D",
        "text": "No, thank you.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Valid refusal."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-A2-L01",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I’m cold.\"",
    "audioAsset": "audio/chris/A21.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "I'll close the window.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Responds to cold."
      },
      {
        "id": "B",
        "text": "Let's sit in front of the fan.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Would make cold worse."
      },
      {
        "id": "C",
        "text": "Do you want my jacket?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Responds to cold."
      },
      {
        "id": "D",
        "text": "Let's go inside.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Responds to cold."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L02",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Intention and reason",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"It’s starting to rain. Let’s go inside.\"",
    "audioAsset": "audio/chris/A22.m4a",
    "imageAssets": [],
    "prompt": "Why does Chrisler want to go inside?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Because the weather is getting worse.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Acceptable paraphrase."
      },
      {
        "id": "B",
        "text": "Because he wants to go swimming.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong reason."
      },
      {
        "id": "C",
        "text": "Because Alex is asleep.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Unrelated."
      },
      {
        "id": "D",
        "text": "Because it is starting to rain.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct reason."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L03",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "Alex finished his homework, then went outside to play football.",
    "audioAsset": "audio/chris/A23.m4a",
    "imageAssets": [],
    "prompt": "What did Alex do before playing football?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He finished his homework.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct sequence."
      },
      {
        "id": "B",
        "text": "He ate dinner.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents event."
      },
      {
        "id": "C",
        "text": "He went to sleep.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong event."
      },
      {
        "id": "D",
        "text": "He played football first.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses sequence."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L04",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"Excuse me, where is the bathroom?\"",
    "audioAsset": "audio/chris/A24.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "I don't like bathrooms.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Does not help/answer location."
      },
      {
        "id": "B",
        "text": "It's down the hall on the left.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Gives directions."
      },
      {
        "id": "C",
        "text": "Go straight and turn right.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Gives directions."
      },
      {
        "id": "D",
        "text": "I'm thirteen years old.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Answers unrelated question."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L05",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "This morning Oman forgot his umbrella. It started raining, so he got wet on the way to school.",
    "audioAsset": "audio/chris/A25.m4a",
    "imageAssets": [],
    "prompt": "Why did Oman get wet?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "It was very hot.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong weather."
      },
      {
        "id": "B",
        "text": "He forgot his umbrella and it rained.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct cause."
      },
      {
        "id": "C",
        "text": "He went swimming before school.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong event."
      },
      {
        "id": "D",
        "text": "His umbrella was too big.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents cause."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L06",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"Can you help me carry this box?\"",
    "audioAsset": "audio/chris/A26.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Yes, where should I put it?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural help."
      },
      {
        "id": "B",
        "text": "The box is yesterday.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Does not show functional understanding."
      },
      {
        "id": "C",
        "text": "Sure.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural acceptance."
      },
      {
        "id": "D",
        "text": "Of course.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural acceptance."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L07",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Intention and reason",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I’m going to bed early because I have to get up at five tomorrow.\"",
    "audioAsset": "audio/chris/A27.m4a",
    "imageAssets": [],
    "prompt": "Why is Alex going to bed early?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He slept until five today.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time/meaning."
      },
      {
        "id": "B",
        "text": "He wants to watch a late movie.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts going early."
      },
      {
        "id": "C",
        "text": "He has no plans tomorrow.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts reason."
      },
      {
        "id": "D",
        "text": "He has to wake up very early.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct reason."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-A2-L08",
    "stage": "quick",
    "rankSignal": "Traveler/A2",
    "cefrSignal": "A2",
    "band": "A2",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"Sorry, I’m late.\"",
    "audioAsset": "audio/chris/A28.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "That's okay.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "B",
        "text": "No problem.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "C",
        "text": "I'm glad you're here.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "D",
        "text": "Congratulations on being early.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands late/early."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": true
  },
  {
    "id": "QT-B1-R01",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Intention and reason",
    "stimulusType": "text",
    "stimulusText": "Oman: \"Do you want to come to the market?\" Alex: \"I’d like to, but I promised my brother I’d help him this afternoon.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is Alex telling Oman?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He probably cannot go because he has another commitment.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "He wants to go, but he already promised to help his brother.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He dislikes the market.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Confuses inability with dislike."
      },
      {
        "id": "D",
        "text": "His brother is coming too.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents detail."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R02",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"Don’t worry about being exactly on time. Around six is fine.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What does Chrisler mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The meeting is cancelled.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong meaning."
      },
      {
        "id": "B",
        "text": "Alex does not need to arrive at exactly 6:00.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "A little before or after six is okay.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct paraphrase."
      },
      {
        "id": "D",
        "text": "Alex must arrive before 5:30.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses flexibility."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R03",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Connected meaning",
    "stimulusType": "text",
    "stimulusText": "Ben planned to study after dinner, but his cousin called and asked for help moving a table. Ben helped for an hour and studied when he got home.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What changed Ben’s plan?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "His teacher called him.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong person."
      },
      {
        "id": "B",
        "text": "He bought a new table.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misreads event."
      },
      {
        "id": "C",
        "text": "His cousin asked him for help.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He decided not to study at all.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Study was delayed, not cancelled."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R04",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "text",
    "stimulusText": "The café was busy, so we decided to eat somewhere else.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Which sentence means the same thing?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The café was empty, so we stayed.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses condition."
      },
      {
        "id": "B",
        "text": "We ate there because it was busy.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses decision."
      },
      {
        "id": "C",
        "text": "We left because the food was bad.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Changes reason."
      },
      {
        "id": "D",
        "text": "We chose another place because the café was crowded.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct paraphrase."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R05",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Alex: \"I’m nervous about tomorrow’s interview. I’ve never done one in English before.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "That makes sense. Just focus on answering clearly.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant support."
      },
      {
        "id": "B",
        "text": "You’ll probably feel better after some practice.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant support."
      },
      {
        "id": "C",
        "text": "Great, so your interview was yesterday.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misunderstands time."
      },
      {
        "id": "D",
        "text": "We can practice a few questions now.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Helpful relevant response."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R06",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Connected meaning",
    "stimulusType": "text",
    "stimulusText": "Netti wanted to join the trip, but the bus was already full. She asked whether she could travel separately and meet the group there.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is Netti trying to do?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Find another way to join the trip.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct intention."
      },
      {
        "id": "B",
        "text": "Meet the group even though she cannot take their bus.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Cancel the whole trip.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overstates intention."
      },
      {
        "id": "D",
        "text": "Ask everyone else to travel separately.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong practical meaning."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R07",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Intention and reason",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I can lend you the book, but I need it back by Friday.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is important?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Alex cannot borrow the book.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses offer."
      },
      {
        "id": "B",
        "text": "The book must be returned by Friday.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct condition."
      },
      {
        "id": "C",
        "text": "Alex can keep the book forever.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses condition."
      },
      {
        "id": "D",
        "text": "Chrisler needs the book today.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Changes deadline."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-R08",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Reading",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "text",
    "stimulusText": "Alex: \"I think I sent the message to the wrong person.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Check who received it first.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant response."
      },
      {
        "id": "B",
        "text": "Good, then there is nothing to fix.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores problem."
      },
      {
        "id": "C",
        "text": "Can you delete it or explain the mistake?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant response."
      },
      {
        "id": "D",
        "text": "Maybe send a quick apology.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant response."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L01",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I wanted to go cycling, but my bike had a flat tire, so I stayed home.\"",
    "audioAsset": "audio/chris/B11.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler naturally say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "At least you didn't get stuck far from home.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands situation."
      },
      {
        "id": "B",
        "text": "Great! How far did you cycle?",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses that he did not go."
      },
      {
        "id": "C",
        "text": "That's annoying. Did you fix it?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands problem."
      },
      {
        "id": "D",
        "text": "Maybe you can go tomorrow.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands missed plan."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L02",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I’ve been waiting for the bus for almost an hour.\" Chrisler: \"Really? That’s terrible. I hope it comes soon.\"",
    "audioAsset": "audio/chris/G5.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say next?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Yeah, I hope so.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural continuation."
      },
      {
        "id": "B",
        "text": "Maybe I'll just walk home.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural continuation."
      },
      {
        "id": "C",
        "text": "I got here five minutes ago, so I haven't been waiting.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts own statement."
      },
      {
        "id": "D",
        "text": "Thanks. Me too.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural continuation."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L03",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"Around six is fine. You don’t need to rush.\"",
    "audioAsset": "audio/chris/B13.m4a",
    "imageAssets": [],
    "prompt": "What does he mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The exact arrival time is flexible.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "Alex can arrive around six without worrying.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Alex is already too late.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong meaning."
      },
      {
        "id": "D",
        "text": "Alex must arrive exactly at six.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses flexibility."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L04",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"I thought the shop closed at eight, but when I got there at seven-thirty, the lights were off and the door was locked.\"",
    "audioAsset": "audio/chris/B14.m4a",
    "imageAssets": [],
    "prompt": "What happened?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Oman forgot where the shop was.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents issue."
      },
      {
        "id": "B",
        "text": "The shop was already closed.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Oman arrived before it opened.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time relation."
      },
      {
        "id": "D",
        "text": "The shop stayed open later than expected.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L05",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Intention and reason",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I’m not sure I can come on Saturday. My grandparents might visit.\"",
    "audioAsset": "audio/chris/B15.m4a",
    "imageAssets": [],
    "prompt": "What does Alex mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "His grandparents already left.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong time/meaning."
      },
      {
        "id": "B",
        "text": "His Saturday plans are uncertain.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He may be busy with family.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He definitely refuses to come.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too absolute."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L06",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"Could you speak a little more slowly? I didn’t catch the last part.\"",
    "audioAsset": "audio/chris/B16.m4a",
    "imageAssets": [],
    "prompt": "What could Alex say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Sorry, I'll slow down.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural repair."
      },
      {
        "id": "B",
        "text": "Good, so you understood everything.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts request."
      },
      {
        "id": "C",
        "text": "Sure, I'll say it again.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural response."
      },
      {
        "id": "D",
        "text": "Of course. Which part?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural clarification."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L07",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "David left home early because he expected heavy traffic. The roads were clear, so he arrived twenty minutes early.",
    "audioAsset": "audio/chris/B17.m4a",
    "imageAssets": [],
    "prompt": "Why did David arrive early?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He missed his bus.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong event."
      },
      {
        "id": "B",
        "text": "He left late but drove faster.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "C",
        "text": "His meeting started later.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Not stated."
      },
      {
        "id": "D",
        "text": "He left early and the traffic was lighter than expected.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B1-L08",
    "stage": "quick",
    "rankSignal": "Pathfinder/B1",
    "cefrSignal": "B1",
    "band": "B1",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I forgot to bring the form you asked for.\"",
    "audioAsset": "audio/chris/B18.m4a",
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Can you bring it tomorrow?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant solution."
      },
      {
        "id": "B",
        "text": "Can you send me a photo of it later?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant solution."
      },
      {
        "id": "C",
        "text": "Okay, just don't forget next time.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Relevant response."
      },
      {
        "id": "D",
        "text": "Perfect, that's exactly what I needed today.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts missing form."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R01",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I don’t think the idea is bad. I’m just not convinced we’re ready to use it yet.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Oman naturally say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "So you want more time before making a decision?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands hesitation."
      },
      {
        "id": "B",
        "text": "What would need to change before you'd feel ready?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Understands conditional openness."
      },
      {
        "id": "C",
        "text": "So you're not rejecting it completely.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct nuance."
      },
      {
        "id": "D",
        "text": "Great, then we'll start using it immediately.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses hesitation."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R02",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "text",
    "stimulusText": "Alex: \"I wouldn’t say the meeting was useless, but we spent too much time discussing things we’d already agreed on.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What does Alex mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Everyone disagreed about everything.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite of already agreed."
      },
      {
        "id": "B",
        "text": "The meeting had some value, but it was inefficient.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Some of the discussion was unnecessary.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "Nothing useful happened at all.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores qualification."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R03",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Intention and reason",
    "stimulusType": "text",
    "stimulusText": "Netti had agreed to help with the event. Later, she learned her family would be visiting at the same time, so she asked whether she could prepare the posters in advance instead.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is Netti trying to do?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Avoid helping completely.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Misses compensating action."
      },
      {
        "id": "B",
        "text": "Ask her family to organize the event.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Invents detail."
      },
      {
        "id": "C",
        "text": "Keep her commitment in a different way.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "Help the group even though she cannot be there.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R04",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "text",
    "stimulusText": "I don’t mind changing the plan. I just wish we’d talked about it before everyone assumed I would agree.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is the speaker mainly unhappy about?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "People assumed agreement without asking.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "They refuse to change the plan.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Explicitly false."
      },
      {
        "id": "C",
        "text": "They do not understand the new plan.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Not the complaint."
      },
      {
        "id": "D",
        "text": "The decision was made without discussing it with them first.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R05",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "text",
    "stimulusText": "Oman: \"I agree with the goal. I’m less sure about the way we’re trying to reach it.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is Oman saying?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He is not rejecting the whole project.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct implication."
      },
      {
        "id": "B",
        "text": "He opposes the goal itself.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses stance."
      },
      {
        "id": "C",
        "text": "He thinks the method is perfect.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts uncertainty."
      },
      {
        "id": "D",
        "text": "He supports the aim but questions the method.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R06",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"If we rush this now, we may save an hour today and create a week of problems later.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is his main point?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "A quick decision could cause bigger problems later.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "Saving time now may not actually save time overall.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct paraphrase."
      },
      {
        "id": "C",
        "text": "The project should always be delayed for a week.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overgeneralizes."
      },
      {
        "id": "D",
        "text": "One hour is more important than future problems.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R07",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Intention and reason",
    "stimulusType": "text",
    "stimulusText": "Alex: \"I said I’d come tonight, but I have an exam tomorrow and I still have a lot to study.\" Chrisler: \"No problem. We can do it another time.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What could Alex say next?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Great, I'll definitely come tonight anyway.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts implied cancellation."
      },
      {
        "id": "B",
        "text": "Thanks for understanding.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      },
      {
        "id": "C",
        "text": "Maybe we can meet this weekend.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      },
      {
        "id": "D",
        "text": "I'll let you know when I'm free.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-R08",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Reading",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I’m not saying you were wrong to be upset. I’m saying the message you sent probably made the problem harder to solve.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What distinction is he making?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He thinks Alex had no reason to be upset.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts first sentence."
      },
      {
        "id": "B",
        "text": "He thinks the message solved the problem.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "C",
        "text": "The feeling may be understandable even if the response was unhelpful.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He accepts the emotion but questions the action.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L01",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Intention and reason",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"Are you still planning to present the project tomorrow?\" Alex: \"I was, but after seeing the latest results, I’d rather check everything once more before we show it to everyone.\"",
    "audioAsset": "audio/speechify/B2_ranger_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What has Alex decided?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He wants to present immediately because the results are excellent.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "B",
        "text": "He is cancelling the project permanently.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overstates."
      },
      {
        "id": "C",
        "text": "He wants to delay the presentation to check the project again.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He is no longer comfortable presenting tomorrow.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L02",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I understand why you’re frustrated, but sending that message now will probably make the situation worse.\"",
    "audioAsset": "audio/speechify/B2_ranger_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What could Alex naturally say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Maybe I should rewrite it before I send anything.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      },
      {
        "id": "B",
        "text": "Okay. I'll think about it first.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      },
      {
        "id": "C",
        "text": "Exactly. That's why I'm going to send it immediately.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Pretends agreement while doing opposite."
      },
      {
        "id": "D",
        "text": "You're probably right. I'll wait until I've calmed down.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L03",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Paraphrase and flexibility",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I wouldn’t say the meeting was useless, but we spent too much time discussing things we’d already agreed on.\"",
    "audioAsset": "audio/speechify/B2_ranger_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What does Alex mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The meeting had value, but it was inefficient.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "Some discussion was unnecessary.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "The meeting achieved absolutely nothing.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores qualification."
      },
      {
        "id": "D",
        "text": "They argued because nobody agreed on anything.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L04",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"Are you coming with us?\" Chrisler: \"I said I would, but after what happened yesterday, I’m not so sure anymore.\"",
    "audioAsset": "audio/speechify/B2_ranger_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What is Chrisler communicating?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He never planned to go.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts 'I said I would'."
      },
      {
        "id": "B",
        "text": "He is reconsidering his earlier decision.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He is now uncertain about going.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He is completely certain he will go.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L05",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I’m open to trying it. I just don’t want us to pretend we already know it will work.\"",
    "audioAsset": "audio/speechify/B2_ranger_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What is his position?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He is certain the idea will work.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts caution."
      },
      {
        "id": "B",
        "text": "He is willing to try but wants realistic expectations.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He supports testing the idea without assuming success.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He refuses to try the idea.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L06",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Everyday interaction",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"I know I agreed to help, but I’ve just been asked to stay late at work.\"",
    "audioAsset": "audio/speechify/B2_ranger_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What could Chrisler say?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Could someone else cover for you?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural problem-solving."
      },
      {
        "id": "B",
        "text": "Great, so you'll definitely be here at the original time.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores conflict."
      },
      {
        "id": "C",
        "text": "No problem. Can we find another time?",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      },
      {
        "id": "D",
        "text": "Thanks for telling me. We'll work something out.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Natural."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L07",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Connected meaning",
    "stimulusType": "audio",
    "stimulusText": "The team changed the schedule to save time, but the new plan meant two people could no longer attend. They decided to change it again.",
    "audioAsset": "audio/speechify/B2_ranger_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "Why did they change the schedule a second time?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "They wanted a plan that more people could attend.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "The first change worked perfectly.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts reason for changing again."
      },
      {
        "id": "C",
        "text": "They forgot what time the event was.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Not stated."
      },
      {
        "id": "D",
        "text": "The first change created a new problem for two people.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-B2-L08",
    "stage": "quick",
    "rankSignal": "Ranger/B2",
    "cefrSignal": "B2",
    "band": "B2",
    "section": "Listening",
    "functionalCluster": "Nuance and implication",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I’m not asking you to agree with me. I’m asking you to understand why I made the decision.\"",
    "audioAsset": "audio/speechify/B2_ranger_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What does Chrisler want?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Understanding, not necessarily agreement.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "He wants Alex to see his reasoning even if they disagree.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He wants Alex to admit the decision was perfect.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too strong."
      },
      {
        "id": "D",
        "text": "He does not want to explain the decision.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "placement",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-R01",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Reading",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I’m not opposed to changing the system. I’m opposed to changing it before we understand which part is actually causing the problem.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is his position?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Change may be necessary, but the cause should be understood first.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "He is questioning the timing and basis of the change, not change itself.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He believes the system should never change.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Ignores qualification."
      },
      {
        "id": "D",
        "text": "He already knows exactly which part is causing the problem.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Contradicts uncertainty."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-R02",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Reading",
    "functionalCluster": "Subtle pragmatic meaning",
    "stimulusType": "text",
    "stimulusText": "Oman: \"You sound convinced.\" Chrisler: \"I sound more convinced than I feel.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What does Chrisler mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He has no opinion at all.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too absolute."
      },
      {
        "id": "B",
        "text": "He appears more certain than he actually is.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "His confidence in speaking hides some doubt.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "He is completely certain but pretending not to be.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses meaning."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-R03",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Reading",
    "functionalCluster": "Dense discourse integration",
    "stimulusType": "text",
    "stimulusText": "The group agreed that the project was useful, but they disagreed about whether expanding it immediately would strengthen it or simply spread the same unresolved problems to more people.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is the disagreement about?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Whether the project has any value at all.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "They agreed it was useful."
      },
      {
        "id": "B",
        "text": "Whether anyone should be allowed to join.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Not stated."
      },
      {
        "id": "C",
        "text": "Whether expansion now would help or multiply existing problems.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "The timing and consequences of expansion.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-R04",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Reading",
    "functionalCluster": "Lexical flexibility",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"The proposal is appealing precisely because it simplifies the decision. That is also what makes me cautious.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "Why is he cautious?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He is wary because an easy-looking answer may oversimplify the problem.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "He dislikes simple proposals in general.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overgeneralizes."
      },
      {
        "id": "C",
        "text": "He thinks the proposal is impossible to understand.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "D",
        "text": "The simplicity that makes the proposal attractive may hide complexity.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct implication."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-L01",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Listening",
    "functionalCluster": "Subtle pragmatic meaning",
    "stimulusType": "audio",
    "stimulusText": "Alex: \"So you think I should apologize?\" Chrisler: \"I think you should decide whether being understood matters more to you than being right.\"",
    "audioAsset": "audio/speechify/C1_guide_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What is Chrisler suggesting?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "An apology may help if Alex wants understanding more than victory.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct implication."
      },
      {
        "id": "B",
        "text": "Alex must admit that every part of his opinion was wrong.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too absolute."
      },
      {
        "id": "C",
        "text": "Being right is always more important than repairing communication.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "D",
        "text": "Alex should think about the purpose of the conversation, not just winning the argument.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-L02",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Listening",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I’m willing to trust the result. I’m not willing to pretend the process was reliable just because we happened to get the answer we wanted.\"",
    "audioAsset": "audio/speechify/C1_guide_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What distinction is he making?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "A good outcome does not automatically prove the method was sound.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "He accepts the result while still questioning the process.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He rejects both the result and the process.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong stance."
      },
      {
        "id": "D",
        "text": "He thinks the process was reliable because the result was good.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-L03",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Listening",
    "functionalCluster": "Dense discourse integration",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"The first plan was slower but easier to control. The second was faster, but once something went wrong, nobody was sure who was responsible.\"",
    "audioAsset": "audio/speechify/C1_guide_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What trade-off is Oman describing?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Both plans had exactly the same strengths and weaknesses.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "False."
      },
      {
        "id": "B",
        "text": "Speed increased while clarity of responsibility decreased.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "The faster plan sacrificed some control/accountability.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "The slower plan caused more confusion about responsibility.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Reverses."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C1-L04",
    "stage": "quick",
    "rankSignal": "Guide/C1 Screen",
    "cefrSignal": "C1",
    "band": "C1",
    "section": "Listening",
    "functionalCluster": "Lexical flexibility",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I wouldn’t call the decision reckless. Premature might be closer.\"",
    "audioAsset": "audio/speechify/C1_guide_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What does he mean?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He thinks the decision was perfectly timed.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "B",
        "text": "He believes the decision was intentionally dangerous.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Stronger than stated."
      },
      {
        "id": "C",
        "text": "He thinks the decision was made too early rather than with total disregard for risk.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct nuance."
      },
      {
        "id": "D",
        "text": "He is softening the criticism while still questioning the timing.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-R01",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Reading",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"I don’t object to the idea itself. What concerns me is the assumption that because something can be done efficiently, it should automatically be done.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is he questioning?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Whether the action is technically possible at all.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Explicitly not his concern."
      },
      {
        "id": "B",
        "text": "Whether efficiency has any value in any situation.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overgeneralizes."
      },
      {
        "id": "C",
        "text": "Whether efficiency is enough reason to act.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "The decision to do something, not its technical possibility.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-R02",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Reading",
    "functionalCluster": "Subtle pragmatic meaning",
    "stimulusType": "text",
    "stimulusText": "Oman: \"You haven’t rejected the proposal.\" Chrisler: \"No, but I’ve stopped treating the absence of a better option as evidence that this one is good.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What has changed?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "His standard for accepting the proposal has become more demanding.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct implication."
      },
      {
        "id": "B",
        "text": "He has definitely rejected the proposal.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too strong."
      },
      {
        "id": "C",
        "text": "He now believes there are many better alternatives.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Not stated."
      },
      {
        "id": "D",
        "text": "He no longer assumes the proposal is good just because alternatives are weak.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-R03",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Reading",
    "functionalCluster": "Dense discourse integration",
    "stimulusType": "text",
    "stimulusText": "The disagreement was not really about whether the evidence was accurate. Both sides accepted the data. The dispute concerned whether the same evidence justified immediate action or merely justified paying closer attention.",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What is the disagreement about?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "How strongly the evidence should influence action.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "Whether the evidence supports acting now or monitoring more carefully.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "Whether the data itself is trustworthy.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "They agree on accuracy."
      },
      {
        "id": "D",
        "text": "Whether evidence should ever influence decisions.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too broad."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-R04",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Reading",
    "functionalCluster": "Lexical flexibility",
    "stimulusType": "text",
    "stimulusText": "Chrisler: \"The argument is persuasive partly because it makes the alternative sound unreasonable. I’m not yet convinced the alternative actually is unreasonable.\"",
    "audioAsset": null,
    "imageAssets": [],
    "prompt": "What concern is he expressing?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He agrees the alternative is obviously unreasonable.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "B",
        "text": "The argument may be persuasive because of framing rather than because the alternative is truly weak.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He questions whether the comparison is fair.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct implication."
      },
      {
        "id": "D",
        "text": "He believes the main argument is definitely false.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Too strong."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-L01",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Listening",
    "functionalCluster": "Subtle pragmatic meaning",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"I’m less interested in whether he meant to mislead us than in why the explanation made misleading us so easy.\"",
    "audioAsset": "audio/speechify/C2_master_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What is Chrisler focusing on?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "Whether anyone understood the explanation perfectly.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong focus."
      },
      {
        "id": "B",
        "text": "The weakness in the explanation/system that allowed misunderstanding or deception.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "The conditions that made misleading communication easy, not only the speaker's intention.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "Proving that the speaker definitely intended to lie.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Explicitly less interested in intent."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-L02",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Listening",
    "functionalCluster": "Qualification and stance",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"So the result proves the strategy worked?\" Chrisler: \"It proves the strategy worked once. That isn’t quite the same claim.\"",
    "audioAsset": "audio/speechify/C2_master_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "What distinction is Chrisler making?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "The strategy definitely failed.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "B",
        "text": "One success proves it will always work.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Exactly what he rejects."
      },
      {
        "id": "C",
        "text": "One successful outcome does not prove general reliability.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "D",
        "text": "Success in this case is weaker evidence than proof that the strategy works consistently.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-L03",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Listening",
    "functionalCluster": "Dense discourse integration",
    "stimulusType": "audio",
    "stimulusText": "Chrisler: \"The policy solved the problem it was designed to solve. The trouble is that it also changed people’s behavior in ways nobody measured, so we don’t yet know the full cost of calling it a success.\"",
    "audioAsset": "audio/speechify/C2_master_testA_listening.mp3",
    "imageAssets": [],
    "prompt": "Why is he cautious about calling it a success?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "It solved one target problem, but its broader consequences are still unclear.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "It failed to solve the original problem.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Explicitly false."
      },
      {
        "id": "C",
        "text": "He believes every policy has the same cost.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Overgeneralizes."
      },
      {
        "id": "D",
        "text": "The policy may have unmeasured side effects.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  },
  {
    "id": "QT-C2-L04",
    "stage": "quick",
    "rankSignal": "Master/C2 Screen",
    "cefrSignal": "C2",
    "band": "C2",
    "section": "Listening",
    "functionalCluster": "Lexical flexibility",
    "stimulusType": "audio",
    "stimulusText": "Oman: \"You sound skeptical.\" Chrisler: \"Skeptical of the conclusion, yes. Not skeptical of the people who reached it.\"",
    "audioAsset": "audio/speechify/C2_master_testB_listening.mp3",
    "imageAssets": [],
    "prompt": "What is Chrisler clarifying?",
    "interactionType": "single_choice",
    "options": [
      {
        "id": "A",
        "text": "He questions the conclusion without attacking the people.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "B",
        "text": "His disagreement is with the reasoning/result, not their character or sincerity.",
        "score": 1,
        "classification": "FULL",
        "diagnosticRationale": "Correct."
      },
      {
        "id": "C",
        "text": "He distrusts the people personally.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Opposite."
      },
      {
        "id": "D",
        "text": "He agrees with the conclusion but dislikes how it was presented.",
        "score": 0,
        "classification": "INCORRECT",
        "diagnosticRationale": "Wrong stance."
      }
    ],
    "feedbackCorrect": "Yes — that fits the English.",
    "feedbackIncorrect": "Try again in review mode and focus on the practical meaning.",
    "routingWeight": 1,
    "boundaryRole": "screen",
    "accessibilityText": "",
    "sourceReference": "V2 Quick Test 80-item approved content bank",
    "audioReady": false
  }
]);
