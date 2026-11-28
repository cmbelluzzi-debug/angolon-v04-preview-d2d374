/* AngolOn Level Test V2 — final conformance layer.
 *
 * QUICK_ITEMS in content.js remains the approved 80-item source baseline.
 * This file applies only the bounded production conformance needed to attach
 * the supplied real recordings, preserve picture-task asset slots, prevent
 * the known bus-waiting repetition, and add the minimum C2 Full-Test evidence.
 */

const AUDIO_CATALOG = Object.freeze({
  "audio/chris/A1.m4a": { system: "Chris recording", transcript: "Alex is standing next to the tower.", sha256: "ac647a2c75ee83b6d678a90c7eedb27957decddc55604bfa60a07f750714e7cc" },
  "audio/chris/A2.m4a": { system: "Chris recording", transcript: "The cat is on the chair.", sha256: "8cd3738f0f4c4ceddadb6bd7a8c39c91d9eaba485d54596c935112b266bb06e2" },
  "audio/chris/A3.m4a": { system: "Chris recording", transcript: "Please sit here.", sha256: "3ac74c8baee1a9eb64b2c15affe1f7debb4c2d53daf628d67449472d4c35b863" },
  "audio/chris/A4.m4a": { system: "Chris recording", transcript: "What is your name?", sha256: "5b74d25cfcf0ff5086c9da736c6f67f1161f1fea7989e49c5d13ec621418a9f1" },
  "audio/chris/A5.m4a": { system: "Chris recording", transcript: "Alex is walking to the castle.", sha256: "fe87f5027f8b9acb7f321a8b973956251696c81d37ef3a152a6e7459348deca6" },
  "audio/chris/A6.m4a": { system: "Chris recording", transcript: "It is ten o'clock.", sha256: "036a2aa7b1fbcdf69950a7373bb864ef5138e6747f6b99e4c3ec6c49acd7e2c4" },
  "audio/chris/A7.m4a": { system: "Chris recording", transcript: "I am hungry.", sha256: "25a732dfb0d51237f50c765655edcd9160ab162953235ca3c272e95c97280b06" },
  "audio/chris/A8.m4a": { system: "Chris recording", transcript: "The blue key is on the desk.", sha256: "f9a06d28fd5a4f891b5b82e8b2d945418b4c5bfec15110b7f57fe9ae7f45b853" },
  "audio/chris/A21.m4a": { system: "Chris recording", transcript: "I'm cold.", sha256: "23de4cdfb6805075ad2b9992a6404fdfcc435e9951d418802dac725967ef013c" },
  "audio/chris/A22.m4a": { system: "Chris recording", transcript: "It's starting to rain. Let's go inside.", sha256: "d11b786780021b72d289db8fc2045d59ab3d8cec738f4a3be245ee949530e61d" },
  "audio/chris/A23.m4a": { system: "Chris recording", transcript: "Alex finished his homework, then went outside to play football.", sha256: "3f5ce78e2bb550fb349ff9a3756481e0dc3a160732b8932319666923f2ca9a99" },
  "audio/chris/A24.m4a": { system: "Chris recording", transcript: "Excuse me, where is the bathroom?", sha256: "28d45eb9bd65b0cd44e6706ecc1ff4c8c2a0e29cefef74abeddd6278c271e313" },
  "audio/chris/A25.m4a": { system: "Chris recording", transcript: "This morning Oman forgot his umbrella. It started raining, so he got wet on the way to school.", sha256: "46d6ee1f24cd5feff9869ea7e73fdbca008ff74681c831a79c2af3121eb6d9e6" },
  "audio/chris/A26.m4a": { system: "Chris recording", transcript: "Can you help me carry this box?", sha256: "fc34deb3f34b1626e76b0e5bac1e77fc5a8f188efbce8090bac57e71d0a65951" },
  "audio/chris/A27.m4a": { system: "Chris recording", transcript: "I'm going to bed early because I have to get up at five tomorrow.", sha256: "3c5bd51b702422a03cd55454644ec25d457b431b1e75fc1fef707cda1c8959f1" },
  "audio/chris/A28.m4a": { system: "Chris recording", transcript: "Sorry, I'm late.", sha256: "9cb5de81b0a3a8b7d68f58c621eff93e4fe8189c86c26cd2e8862471e8f92fa2" },
  "audio/chris/B11.m4a": { system: "Chris recording", transcript: "I wanted to go cycling, but my bike had a flat tire, so I stayed home.", sha256: "1df73cbd4686850d27516bc9cdfcebefac882bdd3741193c468d4c4d88c727f2" },
  "audio/chris/B13.m4a": { system: "Chris recording", transcript: "Around six is fine. You don't need to rush.", sha256: "d0694be0bd0152ec628510a7322a9baefd07f9c215646a337e1eac35ee843c3d" },
  "audio/chris/B14.m4a": { system: "Chris recording", transcript: "I thought the shop closed at eight, but when I got there at seven-thirty, the lights were off and the door was locked.", sha256: "a580ef06de784b6aeaff6edb7d583b8fa16f492586a55620e90b0ee68ec10991" },
  "audio/chris/B15.m4a": { system: "Chris recording", transcript: "I'm not sure I can come on Saturday. My grandparents might visit.", sha256: "2fcf6dd4787e2aaaf829854d4e1bc5d755613884a01d600ab525f1c6e3399fe5" },
  "audio/chris/B16.m4a": { system: "Chris recording", transcript: "Could you speak a little more slowly? I didn't catch the last part.", sha256: "51583ec6d89df23a8abec3eac6e3a19522f5b3c9e12cc5d3a1ca063d3acc0eed" },
  "audio/chris/B17.m4a": { system: "Chris recording", transcript: "David left home early because he expected heavy traffic. The roads were clear, so he arrived twenty minutes early.", sha256: "d8776237ad479299a8cb9f53b54456a6ebd1d71b2bcfd16d700cf91577ecc94a" },
  "audio/chris/B18.m4a": { system: "Chris recording", transcript: "I forgot to bring the form you asked for.", sha256: "48df9a707ef3abd41eae98bf14d21d10829ad4b55449b08e7450d25e78454cb9" },
  "audio/chris/G2.m4a": { system: "Chris recording", transcript: "Hi! What's your name?", sha256: "5bc59d8e77b1725b0d969e2dbc03c28e6e02da1944b80832d1712f697339d4fb" },
  "audio/chris/G3.m4a": { system: "Chris recording", transcript: "I'm really hungry. I haven't eaten anything today.", sha256: "946e21ffd9cce1045cdf1628b39e34681418ee0565c271f82856defd0b157921" },
  "audio/chris/G4.m4a": { system: "Chris recording", transcript: "Sorry I'm late. I missed the bus, so I had to walk.", sha256: "4418e5f476b0ece2e5a9255506f47d03f49a558d1356a5f732d4a2af1cb2af70" },
  "audio/chris/G5.m4a": { system: "Chris recording", transcript: "I've been waiting for the bus for almost an hour. Really? That's terrible. I hope it comes soon.", sha256: "85f4a0a5db46816b990603b8b833fe951fb311cc9fabac408936a9fe8c0e1e8b" },
  "audio/chris/G6.m4a": { system: "Chris recording", transcript: "I said I'd come tonight, but I have an exam tomorrow and I still have a lot to study. No problem. We can do it another time.", sha256: "4c69c0121ed896fe6fe334d2eef8d37105cf6f11504bad94fd41412d35cd0ae1" },
  "audio/chris/G7.m4a": { system: "Chris recording", transcript: "Are you coming with us? I said I would, but after what happened yesterday, I'm not so sure anymore. I understand. You don't have to decide right now.", sha256: "91b5a84cdc4590afc064b64bdf3337608ed83e946f362cf678665e2243eb3a97" },
  "audio/speechify/B2_ranger_testA_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/B2_ranger_testA_listening.txt", sha256: "fb3c5d163341fe5159f97e68c7dc15f34b218a7d2324fdaf5a2006a106b1f361" },
  "audio/speechify/B2_ranger_testB_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/B2_ranger_testB_listening.txt", sha256: "a1ca1978c8ef2c1eebff6c6dcd7c686d29b73d79dda965269a468aa25be4b95e" },
  "audio/speechify/C1_guide_testA_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/C1_guide_testA_listening.txt", sha256: "1c0ccb85d1a0b6472d815b8dfabc6442598562c6bd7c1b824df17b7c02be3315" },
  "audio/speechify/C1_guide_testB_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/C1_guide_testB_listening.txt", sha256: "b2d2b2d16c4b8ad77a4ced5ffd9cb371155839418e5f6de7f69623a47895bc77" },
  "audio/speechify/C2_master_testA_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/C2_master_testA_listening.txt", sha256: "2c8a14feb3a87eb47c5ba6004c108b92ccb7bcf7725eda37a31ce00172cfeb05" },
  "audio/speechify/C2_master_testB_listening.mp3": { system: "Speechify production", transcriptAsset: "audio/transcripts/C2_master_testB_listening.txt", sha256: "267ca62a8bb8cf81a0984ecad0d05af93e4ce09dbf9b977a6abaef3fb83ea1e3" }
});

const SHORT_AUDIO_BY_ITEM = Object.freeze({
  "GW-01-A1-VISUAL-LOCATION": "audio/chris/A1.m4a",
  "GW-02-A1A2-NAME": "audio/chris/G2.m4a",
  "GW-03-A2-NEED-HUNGER": "audio/chris/G3.m4a",
  "GW-04-A2B1-LATE-BUS": "audio/chris/G4.m4a",
  "GW-05-B1-BUS-WAIT": "audio/chris/G5.m4a",
  "GW-06-B2-EXAM-PLANS": "audio/chris/G6.m4a",
  "GW-07-C1-HESITATION": "audio/chris/G7.m4a",
  "QT-A1-L01": "audio/chris/A1.m4a",
  "QT-A1-L02": "audio/chris/A2.m4a",
  "QT-A1-L03": "audio/chris/A3.m4a",
  "QT-A1-L04": "audio/chris/A4.m4a",
  "QT-A1-L05": "audio/chris/A5.m4a",
  "QT-A1-L06": "audio/chris/A6.m4a",
  "QT-A1-L07": "audio/chris/A7.m4a",
  "QT-A1-L08": "audio/chris/A8.m4a",
  "QT-A2-L01": "audio/chris/A21.m4a",
  "QT-A2-L02": "audio/chris/A22.m4a",
  "QT-A2-L03": "audio/chris/A23.m4a",
  "QT-A2-L04": "audio/chris/A24.m4a",
  "QT-A2-L05": "audio/chris/A25.m4a",
  "QT-A2-L06": "audio/chris/A26.m4a",
  "QT-A2-L07": "audio/chris/A27.m4a",
  "QT-A2-L08": "audio/chris/A28.m4a",
  "QT-B1-L01": "audio/chris/B11.m4a",
  "QT-B1-L02": "audio/chris/G5.m4a",
  "QT-B1-L03": "audio/chris/B13.m4a",
  "QT-B1-L04": "audio/chris/B14.m4a",
  "QT-B1-L05": "audio/chris/B15.m4a",
  "QT-B1-L06": "audio/chris/B16.m4a",
  "QT-B1-L07": "audio/chris/B17.m4a",
  "QT-B1-L08": "audio/chris/B18.m4a"
});

const VISUAL_ITEM_OVERRIDES = Object.freeze({
  "GW-01-A1-VISUAL-LOCATION": ["alex-beside-tower", "alex-inside-house", "alex-running-forest", "alex-sitting-river"],
  "QT-A1-L01": ["alex-running-forest", "chrisler-beside-tower", "alex-beside-tower", "alex-inside-house"],
  "QT-A1-L02": ["cat-under-chair", "dog-on-chair", "cat-on-table", "cat-on-chair"],
  "QT-A1-L05": ["oman-toward-castle", "alex-toward-castle", "alex-away-castle", "alex-sitting-home"],
  "QT-A1-L06": ["clock-10-30", "clock-12-00", "clock-10-00", "clock-2-00"],
  "QT-A1-L08": ["blue-key-on-desk", "red-key-on-desk", "blue-key-under-desk", "blue-book-on-desk"]
});

const GATEWAY_DIAGNOSTICS = Object.freeze({
  "GW-01-A1-VISUAL-LOCATION": ["Understands person, standing, next to, and tower.", "Understands the person but not the location or object.", "Misunderstands both action and location.", "Recognizes proximity but not the action or object."],
  "GW-02-A1A2-NAME": ["Answers a different personal-information question.", "Natural answer to the name question.", "Natural answer to the name question.", "Natural short answer to the name question."],
  "GW-03-A2-NEED-HUNGER": ["Offers a practical source of food.", "Misidentifies hunger as tiredness.", "Offers a practical response to hunger.", "Offers food directly."],
  "GW-04-A2B1-LATE-BUS": ["Responds naturally to the walk.", "Continues naturally from the bus explanation.", "Contradicts the fact that the bus was missed.", "Accepts the apology and arrival."],
  "GW-05-B1-BUS-WAIT": ["Continues the present situation naturally.", "Offers a practical alternative after waiting.", "Contradicts the continuing wait.", "Responds naturally to the expressed hope."],
  "GW-06-B2-EXAM-PLANS": ["Acknowledges the other speaker's understanding.", "Suggests a realistic new arrangement.", "Keeps the arrangement open appropriately.", "Contradicts the stated need to study."],
  "GW-07-C1-HESITATION": ["Contradicts the speaker's uncertainty.", "Acknowledges the offered time and uncertainty.", "Responds naturally to tactful understanding.", "Keeps the decision open while promising follow-up."],
  "GW-08-C2-SHOULD-VS-CAN": ["Confirms the distinction concisely.", "Reverses the exact distinction in the exchange.", "Confirms that possibility and desirability are separate.", "Paraphrases the distinction precisely."]
});

const GATEWAY_FEEDBACK = Object.freeze({
  "GW-01-A1-VISUAL-LOCATION": ["Yes — Alex is next to the tower.", "Listen for the action, place, and object: Alex is standing next to the tower."],
  "GW-02-A1A2-NAME": ["Yes — that answers the question naturally.", "Chrisler asked for Alex's name."],
  "GW-03-A2-NEED-HUNGER": ["Yes — that response makes sense because Alex is hungry.", "Alex says he is hungry and has not eaten."],
  "GW-04-A2B1-LATE-BUS": ["Yes — that response fits what Chrisler said.", "Chrisler missed the bus and had to walk."],
  "GW-05-B1-BUS-WAIT": ["Yes — that continues the conversation naturally.", "Choose a response that fits Alex's situation now."],
  "GW-06-B2-EXAM-PLANS": ["Yes — that fits Alex's situation and Chrisler's response.", "Alex said he still has a lot to study."],
  "GW-07-C1-HESITATION": ["Yes — Chrisler is unsure and needs time to decide.", "Chrisler is no longer certain that he wants to go."],
  "GW-08-C2-SHOULD-VS-CAN": ["Yes — the concern is whether the action should be taken, not whether it can be done.", "Chrisler accepts that it may be possible; his concern is the decision to do it."]
});

function productionOptions(options) {
  return options.map((option, index) => ({
    ...option,
    imageAsset: option.imageAsset || null,
    sourcePosition: index
  }));
}

function makeAudioOverride(item, data) {
  return {
    ...item,
    ...data,
    stimulusType: "audio",
    audioReady: true,
    audioCatalogEntry: data.audioAsset,
    options: productionOptions(data.options),
    sourceReference: `${item.sourceReference}; bounded Speechify production-audio conformance`,
    audioQA: Object.freeze({
      transcriptAsset: AUDIO_CATALOG[data.audioAsset].transcriptAsset,
      passageTitle: data.audioTitle,
      evidenceAnchor: data.evidenceAnchor,
      constructAgreement: data.constructAgreement,
      reviewedAgainstSuppliedScript: true
    })
  };
}

const ADVANCED_AUDIO_OVERRIDES = Object.freeze({
  "QT-B2-L01": {
    audioAsset: "audio/speechify/B2_ranger_testA_listening.mp3", audioGroup: "B2-PATTERN", audioTitle: "The Pattern",
    stimulusText: "Speechify passage: The Pattern", prompt: "What common pattern does Oman notice?", functionalCluster: "Dense discourse integration",
    evidenceAnchor: "Both Porcupine and Gangle withdraw, react badly when challenged, and become more isolated as conflict grows.",
    constructAgreement: "Connects repeated behavior across an extended B2 narrative.",
    options: [
      { id:"A", text:"Both become more isolated as conflict grows.", score:1, classification:"FULL", diagnosticRationale:"Identifies the shared pattern." },
      { id:"B", text:"Both were trapped in exactly the same place.", score:0, classification:"INCORRECT", diagnosticRationale:"Confuses different events with the pattern." },
      { id:"C", text:"Both wrote notes about the tower.", score:0, classification:"INCORRECT", diagnosticRationale:"Attributes Oman's action to them." },
      { id:"D", text:"Both immediately became calmer when challenged.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses their reaction." }
    ]
  },
  "QT-B2-L02": {
    audioAsset: "audio/speechify/B2_ranger_testA_listening.mp3", audioGroup: "B2-PATTERN", audioTitle: "The Pattern",
    stimulusText: "Speechify passage: The Pattern", prompt: "What does Oman mean when he says he is comparing the patterns?", functionalCluster: "Paraphrase and flexibility",
    evidenceAnchor: "He is not claiming that Gangle and Porcupine are the same; he is comparing how conflict and isolation develop around them.",
    constructAgreement: "Understands an explicit correction and its practical implication.",
    options: [
      { id:"A", text:"The two situations show similar developments, even though the people and events are different.", score:1, classification:"FULL", diagnosticRationale:"Preserves Oman's distinction." },
      { id:"B", text:"Gangle and Porcupine are actually the same person.", score:0, classification:"INCORRECT", diagnosticRationale:"Turns comparison into identity." },
      { id:"C", text:"Only the drawings matter; the events are unrelated.", score:0, classification:"INCORRECT", diagnosticRationale:"Misses the proposed connection." },
      { id:"D", text:"The Chrisler has already proved every mystery has one cause.", score:0, classification:"INCORRECT", diagnosticRationale:"Overstates tentative evidence." }
    ]
  },
  "QT-B2-L03": {
    audioAsset: "audio/speechify/B2_ranger_testA_listening.mp3", audioGroup: "B2-PATTERN", audioTitle: "The Pattern",
    stimulusText: "Speechify passage: The Pattern", prompt: "Why do the pieces seem to fit only partly?", functionalCluster: "Nuance and implication",
    evidenceAnchor: "The notes suggest a connection between broken Bonds and the darkness, but the explanation is not complete.",
    constructAgreement: "Understands cautious conclusion rather than certainty.",
    options: [
      { id:"A", text:"They can see a possible connection, but they still do not understand everything.", score:1, classification:"FULL", diagnosticRationale:"Captures the qualified conclusion." },
      { id:"B", text:"They have solved the whole mystery and need no more evidence.", score:0, classification:"INCORRECT", diagnosticRationale:"Removes the stated uncertainty." },
      { id:"C", text:"The papers literally do not fit on the desk.", score:0, classification:"INCORRECT", diagnosticRationale:"Takes the phrase literally." },
      { id:"D", text:"Oman decides the events cannot be connected at all.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the emerging conclusion." }
    ]
  },
  "QT-B2-L04": {
    audioAsset: "audio/speechify/B2_ranger_testA_listening.mp3", audioGroup: "B2-PATTERN", audioTitle: "The Pattern",
    stimulusText: "Speechify passage: The Pattern", prompt: "What does Oman currently suspect about the darkness?", functionalCluster: "Intention and reason",
    evidenceAnchor: "The darkness appears to grow wherever Bonds break.",
    constructAgreement: "Identifies the speaker's evidence-based working theory.",
    options: [
      { id:"A", text:"It grows where relationships and Bonds break down.", score:1, classification:"FULL", diagnosticRationale:"States Oman's theory." },
      { id:"B", text:"It appears only when someone writes in a notebook.", score:0, classification:"INCORRECT", diagnosticRationale:"Confuses observation with cause." },
      { id:"C", text:"It is caused only by the fire ceremony going out.", score:0, classification:"INCORRECT", diagnosticRationale:"Narrows the evidence incorrectly." },
      { id:"D", text:"It disappears whenever people become isolated.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the relationship." }
    ]
  },
  "QT-B2-L05": {
    audioAsset: "audio/speechify/B2_ranger_testB_listening.mp3", audioGroup: "B2-EXPEDITION", audioTitle: "The Final Expedition",
    stimulusText: "Speechify passage: The Final Expedition", prompt: "How does Doni think the darkness entered the server?", functionalCluster: "Connected meaning",
    evidenceAnchor: "It used the server's connection without needing to understand the server itself.",
    constructAgreement: "Follows a technical explanation in narrative context.",
    options: [
      { id:"A", text:"It used the connection into the system.", score:1, classification:"FULL", diagnosticRationale:"Matches Doni's explanation." },
      { id:"B", text:"It learned to operate every part of the server first.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts Doni's distinction." },
      { id:"C", text:"Gangle carried it there on the flash drive.", score:0, classification:"INCORRECT", diagnosticRationale:"Invents a cause and misuses the clean copy." },
      { id:"D", text:"The Chronicles created it inside Flowpoint.", score:0, classification:"INCORRECT", diagnosticRationale:"Attributes it to the wrong object." }
    ]
  },
  "QT-B2-L06": {
    audioAsset: "audio/speechify/B2_ranger_testB_listening.mp3", audioGroup: "B2-EXPEDITION", audioTitle: "The Final Expedition",
    stimulusText: "Speechify passage: The Final Expedition", prompt: "Why is Doni's flash drive important?", functionalCluster: "Intention and reason",
    evidenceAnchor: "It holds a clean copy they can use after cutting off the compromised connection.",
    constructAgreement: "Connects the proposed action with the available solution.",
    options: [
      { id:"A", text:"It contains a clean copy they can rebuild from.", score:1, classification:"FULL", diagnosticRationale:"Understands its practical purpose." },
      { id:"B", text:"It is the source of the dark smoke.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses clean and compromised." },
      { id:"C", text:"It proves that Gangle is already at the tower.", score:0, classification:"INCORRECT", diagnosticRationale:"Invents evidence." },
      { id:"D", text:"It lets Oman replace the Chronicles.", score:0, classification:"INCORRECT", diagnosticRationale:"Confuses two carried items." }
    ]
  },
  "QT-B2-L07": {
    audioAsset: "audio/speechify/B2_ranger_testB_listening.mp3", audioGroup: "B2-EXPEDITION", audioTitle: "The Final Expedition",
    stimulusText: "Speechify passage: The Final Expedition", prompt: "What does the empty place in the group show?", functionalCluster: "Nuance and implication",
    evidenceAnchor: "Gangle should have been with them but is absent.",
    constructAgreement: "Understands an absence expressed indirectly.",
    options: [
      { id:"A", text:"Gangle is missing from the expedition.", score:1, classification:"FULL", diagnosticRationale:"Infers the named absence." },
      { id:"B", text:"The Chrisler forgot to bring the staff.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the opening." },
      { id:"C", text:"Nobody knows where the tower is.", score:0, classification:"INCORRECT", diagnosticRationale:"They are approaching it." },
      { id:"D", text:"The group deliberately left Doni behind.", score:0, classification:"INCORRECT", diagnosticRationale:"Doni is present." }
    ]
  },
  "QT-B2-L08": {
    audioAsset: "audio/speechify/B2_ranger_testB_listening.mp3", audioGroup: "B2-EXPEDITION", audioTitle: "The Final Expedition",
    stimulusText: "Speechify passage: The Final Expedition", prompt: "What is implied when the smoke shifts at the end?", functionalCluster: "Nuance and implication",
    evidenceAnchor: "The darkness has become aware of the group.",
    constructAgreement: "Understands a straightforward narrative implication.",
    options: [
      { id:"A", text:"The darkness has noticed that they are there.", score:1, classification:"FULL", diagnosticRationale:"Matches the final implication." },
      { id:"B", text:"The danger has ended and the air is clear.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the threat." },
      { id:"C", text:"Gangle has returned and moved the smoke.", score:0, classification:"INCORRECT", diagnosticRationale:"Invents an actor." },
      { id:"D", text:"The server has already been safely rebuilt.", score:0, classification:"INCORRECT", diagnosticRationale:"Moves beyond the presented action." }
    ]
  },
  "QT-C1-L01": {
    audioAsset: "audio/speechify/C1_guide_testA_listening.mp3", audioGroup: "C1-MESSENGER", audioTitle: "The Messenger / The Ride",
    stimulusText: "Speechify passage: The Messenger / The Ride", prompt: "Why does the Chrisler insist on a physical message and flash drive?", functionalCluster: "Qualification and stance",
    evidenceAnchor: "He believes the network may be involved in a threat that is no longer merely a school problem.",
    constructAgreement: "Integrates motive, risk, and the change in his assessment.",
    options: [
      { id:"A", text:"He no longer trusts the network and wants the files moved outside it.", score:1, classification:"FULL", diagnosticRationale:"Integrates both precautions." },
      { id:"B", text:"He thinks Doni has forgotten how to send messages.", score:0, classification:"INCORRECT", diagnosticRationale:"Misidentifies the risk." },
      { id:"C", text:"He wants Ishvan to repair the classroom computer online.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the offline instruction." },
      { id:"D", text:"He believes the server is unimportant and can be abandoned.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses its importance." }
    ]
  },
  "QT-C1-L02": {
    audioAsset: "audio/speechify/C1_guide_testA_listening.mp3", audioGroup: "C1-MESSENGER", audioTitle: "The Messenger / The Ride",
    stimulusText: "Speechify passage: The Messenger / The Ride", prompt: "What does Doni mean by “really wrong”?", functionalCluster: "Dense discourse integration",
    evidenceAnchor: "The repeated online hostility is accompanied by physical signs that suggest a larger, non-routine threat.",
    constructAgreement: "Connects the escalating digital and physical evidence.",
    options: [
      { id:"A", text:"The problem appears to extend beyond ordinary messages or a technical fault.", score:1, classification:"FULL", diagnosticRationale:"Captures the escalation." },
      { id:"B", text:"The file transfer is simply taking longer than expected.", score:0, classification:"INCORRECT", diagnosticRationale:"Reduces the threat to routine delay." },
      { id:"C", text:"Ishvan has delivered the message to the wrong house.", score:0, classification:"INCORRECT", diagnosticRationale:"Invents a delivery problem." },
      { id:"D", text:"The AI bot has stopped removing hateful messages.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the described removals." }
    ]
  },
  "QT-C1-L03": {
    audioAsset: "audio/speechify/C1_guide_testB_listening.mp3", audioGroup: "C1-EMPTY-PLACE", audioTitle: "The Empty Place",
    stimulusText: "Speechify passage: The Empty Place", prompt: "What makes Gangle's intervention effective?", functionalCluster: "Subtle pragmatic meaning",
    evidenceAnchor: "Gangle gives different people concrete roles, allowing the defeated group to act together again.",
    constructAgreement: "Understands leadership through coordination rather than individual rescue.",
    options: [
      { id:"A", text:"Gangle reconnects the group by giving people useful roles.", score:1, classification:"FULL", diagnosticRationale:"Identifies the mechanism of change." },
      { id:"B", text:"Gangle defeats the Hoofkoff alone before speaking to anyone.", score:0, classification:"INCORRECT", diagnosticRationale:"Replaces coordination with lone power." },
      { id:"C", text:"Gangle tells everyone to wait for a stronger leader.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the move toward action." },
      { id:"D", text:"Gangle removes people from the battle one by one.", score:0, classification:"INCORRECT", diagnosticRationale:"Misunderstands the assigned roles." }
    ]
  },
  "QT-C1-L04": {
    audioAsset: "audio/speechify/C1_guide_testB_listening.mp3", audioGroup: "C1-EMPTY-PLACE", audioTitle: "The Empty Place",
    stimulusText: "Speechify passage: The Empty Place", prompt: "What is meant by saying the group began becoming a group again?", functionalCluster: "Lexical flexibility",
    evidenceAnchor: "The individuals resume coordinated action and shared purpose after being scattered and defeated.",
    constructAgreement: "Interprets deliberate repetition as a shift from proximity to functioning unity.",
    options: [
      { id:"A", text:"They start acting with shared purpose instead of remaining isolated.", score:1, classification:"FULL", diagnosticRationale:"Paraphrases the functional meaning." },
      { id:"B", text:"They discover that several strangers have joined them.", score:0, classification:"INCORRECT", diagnosticRationale:"Treats group as simple headcount." },
      { id:"C", text:"They decide that only one powerful person should act.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the passage's point." },
      { id:"D", text:"They stop moving so the battle cannot change.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts renewed action." }
    ]
  },
  "QT-C2-L01": {
    audioAsset: "audio/speechify/C2_master_testA_listening.mp3", audioGroup: "C2-LIGHT", audioTitle: "The Light",
    stimulusText: "Speechify canonical passage: The Light", prompt: "What does the passage ultimately present as the source of the Light's power?", functionalCluster: "Dense discourse integration",
    evidenceAnchor: "The staff focuses the Light, but the passage locates its power in the group's choices, sacrifices, courage, and alignment.",
    constructAgreement: "Synthesizes the reframing at the end of a dense canonical passage without requiring outside interpretation.",
    options: [
      { id:"A", text:"The group's connected choices and alignment, focused through the staff.", score:1, classification:"FULL", diagnosticRationale:"Integrates mechanism and reframing." },
      { id:"B", text:"The unbroken strength of the staff by itself.", score:0, classification:"INCORRECT", diagnosticRationale:"Ignores that the staff is cracked and the Light moves through them." },
      { id:"C", text:"The Hoofkoff's scream, which creates the beam.", score:0, classification:"INCORRECT", diagnosticRationale:"Confuses the attack with the response." },
      { id:"D", text:"Oman's Chronicles acting independently of the group.", score:0, classification:"INCORRECT", diagnosticRationale:"Overstates one carried object." }
    ]
  },
  "QT-C2-L02": {
    audioAsset: "audio/speechify/C2_master_testA_listening.mp3", audioGroup: "C2-LIGHT", audioTitle: "The Light",
    stimulusText: "Speechify canonical passage: The Light", prompt: "What is communicated when Gangle takes the other side of the staff without speaking?", functionalCluster: "Subtle pragmatic meaning",
    evidenceAnchor: "Gangle chooses cooperation and shared responsibility before any verbal reconciliation.",
    constructAgreement: "Understands sophisticated meaning carried by action and restrained narration.",
    options: [
      { id:"A", text:"Gangle commits to cooperating even though nothing has yet been explained aloud.", score:1, classification:"FULL", diagnosticRationale:"Captures the pragmatic force of the action." },
      { id:"B", text:"Gangle is trying to take the staff away and leave the circle.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the cooperative action." },
      { id:"C", text:"The Chrisler has asked Gangle a question and is waiting for an answer.", score:0, classification:"INCORRECT", diagnosticRationale:"Invents spoken interaction." },
      { id:"D", text:"Both characters believe the staff is no longer useful.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts their holding it together." }
    ]
  },
  "QT-C2-L03": {
    audioAsset: "audio/speechify/C2_master_testA_listening.mp3", audioGroup: "C2-LIGHT", audioTitle: "The Light",
    stimulusText: "Speechify canonical passage: The Light", prompt: "What does “one connection at a time” emphasize?", functionalCluster: "Lexical flexibility",
    evidenceAnchor: "Unity forms incrementally through individual acts of connection rather than appearing instantly or perfectly.",
    constructAgreement: "Interprets compressed figurative phrasing from its immediate discourse context.",
    options: [
      { id:"A", text:"The group's unity develops gradually through individual choices to connect.", score:1, classification:"FULL", diagnosticRationale:"Preserves the incremental meaning." },
      { id:"B", text:"The group can connect only one electronic cable before stopping.", score:0, classification:"INCORRECT", diagnosticRationale:"Forces an unrelated technical reading." },
      { id:"C", text:"Everyone joins in a perfect circle at exactly the same moment.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts not perfectly/not all at once." },
      { id:"D", text:"Only Peti and Netti remain while everyone else leaves.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the growing circle." }
    ]
  },
  "QT-C2-L04": {
    audioAsset: "audio/speechify/C2_master_testB_listening.mp3", audioGroup: "C2-UNMASKING", audioTitle: "The Unmasking",
    stimulusText: "Speechify canonical passage: The Unmasking", prompt: "Why is “You're late” an effective response in this moment?", functionalCluster: "Subtle pragmatic meaning",
    evidenceAnchor: "The understated, familiar remark acknowledges Gangle's return and releases tension without demanding an immediate defense.",
    constructAgreement: "Understands warmth, understatement, and social function in context.",
    options: [
      { id:"A", text:"It welcomes Gangle back with understated familiarity instead of turning the moment into an interrogation.", score:1, classification:"FULL", diagnosticRationale:"Captures tone and function." },
      { id:"B", text:"It proves the Chrisler is mainly angry about the time of day.", score:0, classification:"INCORRECT", diagnosticRationale:"Takes the line literally and misses context." },
      { id:"C", text:"It rejects everything Gangle has just admitted.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses the accepting response." },
      { id:"D", text:"It tells Gangle to leave before the others see her.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts their walking back together." }
    ]
  }
});

function addVisualAssets(item) {
  const slots = VISUAL_ITEM_OVERRIDES[item.id];
  if (!slots) return item;
  return {
    ...item,
    visualStatus: "final-approved",
    imageAssets: slots.map(name => `assets/assessment/${item.id}/${name}.webp`),
    options: item.options.map((option, index) => ({ ...option, imageAsset: `assets/assessment/${item.id}/${slots[index]}.webp` }))
  };
}

function addShortAudio(item) {
  const audioAsset = SHORT_AUDIO_BY_ITEM[item.id];
  if (!audioAsset) return item;
  return {
    ...item,
    audioAsset,
    audioReady: true,
    audioCatalogEntry: audioAsset,
    stimulusText: item.stimulusText,
    audioQA: Object.freeze({
      suppliedTranscript: AUDIO_CATALOG[audioAsset].transcript,
      constructAgreement: "The supplied short recording carries the same person/action/situation required by the prompt and authored options.",
      reviewedAgainstSuppliedRecordingIndex: true
    })
  };
}

const GATEWAY_ITEMS_RUNTIME = Object.freeze(GATEWAY_ITEMS.map(item => {
  const diagnostics = GATEWAY_DIAGNOSTICS[item.id];
  const feedback = GATEWAY_FEEDBACK[item.id];
  let result = {
    ...item,
    options: item.options.map((option, index) => ({ ...option, diagnosticRationale: diagnostics[index] })),
    feedbackCorrect: feedback[0],
    feedbackIncorrect: feedback[1]
  };
  result = addVisualAssets(addShortAudio(result));
  if (result.id === "GW-05-B1-BUS-WAIT") result = { ...result, scenarioKey: "bus-waiting-canonical" };
  return Object.freeze(result);
}));

const QUICK_ITEMS_RUNTIME = Object.freeze(QUICK_ITEMS.map(item => {
  const advanced = ADVANCED_AUDIO_OVERRIDES[item.id];
  let result = advanced ? makeAudioOverride(item, advanced) : addShortAudio(item);
  result = addVisualAssets(result);
  if (result.id === "QT-B1-L02") result = { ...result, scenarioKey: "bus-waiting-canonical" };
  return Object.freeze(result);
}));

const FULL_ONLY_ITEMS = Object.freeze([
  Object.freeze({
    id: "FT-C2-R05-CONSENSUS", stage: "full", rankSignal: "Master/C2", cefrSignal: "C2", band: "C2", section: "Reading",
    functionalCluster: "Dense discourse integration", advancedConstruct: "Qualification and stance", stimulusType: "text",
    stimulusText: "Although the council's decision was presented as unanimous, several members had supported it only on condition that the trial remain temporary. When the first report described the policy as settled, their objection was not that the vote had been recorded incorrectly, but that a provisional compromise had been turned into an apparent consensus.",
    audioAsset: null, imageAssets: [], prompt: "What are the members objecting to?", interactionType: "single_choice",
    options: productionOptions([
      { id:"A", text:"The report makes their conditional, temporary support sound like final agreement.", score:1, classification:"FULL", diagnosticRationale:"Integrates the qualification and the reporting problem." },
      { id:"B", text:"The report lists the wrong number of people who voted.", score:0, classification:"INCORRECT", diagnosticRationale:"The accuracy of the recorded vote is not their objection." },
      { id:"C", text:"The council never discussed a trial of any kind.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the temporary-trial condition." },
      { id:"D", text:"They now oppose the policy because everyone else rejected it.", score:0, classification:"INCORRECT", diagnosticRationale:"Reverses both the vote and their position." }
    ]),
    feedbackCorrect: "Exactly — temporary, conditional support was presented as settled consensus.",
    feedbackIncorrect: "The vote was recorded accurately; the problem is how conditional support was represented.",
    routingWeight: 1, boundaryRole: "C2 award evidence", difficultyEvidence: "Dense qualification across two sentences",
    accessibilityText: "A written council-policy scenario.", sourceReference: "Full-Test-only V2 conformance item; independently authored 12 August 2026",
    alternateFormGroup: "C2-R-CONSENSUS", audioReady: false
  }),
  Object.freeze({
    id: "FT-C2-L05-RETURN", stage: "full", rankSignal: "Master/C2", cefrSignal: "C2", band: "C2", section: "Listening",
    functionalCluster: "Dense discourse integration", advancedConstruct: "Subtle pragmatic meaning", stimulusType: "audio",
    stimulusText: "Speechify canonical passage: The Unmasking", audioAsset: "audio/speechify/C2_master_testB_listening.mp3",
    audioGroup: "C2-UNMASKING", audioTitle: "The Unmasking", imageAssets: [], prompt: "What does the group's response to Gangle show?", interactionType: "single_choice",
    options: productionOptions([
      { id:"A", text:"They allow reconciliation to begin through acceptance and action without demanding immediate explanations.", score:1, classification:"FULL", diagnosticRationale:"Synthesizes the repeated absence of demands with the welcoming actions." },
      { id:"B", text:"They agree that explanations and apologies will never matter in any situation.", score:0, classification:"INCORRECT", diagnosticRationale:"Turns a contextual response into an absolute claim." },
      { id:"C", text:"They refuse to approach Gangle until the Chrisler gives a speech.", score:0, classification:"INCORRECT", diagnosticRationale:"Contradicts the silent welcome and Netti's action." },
      { id:"D", text:"They treat the unmasking as proof that nothing serious happened.", score:0, classification:"INCORRECT", diagnosticRationale:"Erases the acknowledged harm and tears." }
    ]),
    feedbackCorrect: "Yes — their actions let reconciliation begin before a formal explanation is demanded.",
    feedbackIncorrect: "Notice what the group does — and what nobody demands — when Gangle returns.",
    routingWeight: 1, boundaryRole: "C2 award evidence", difficultyEvidence: "Synthesis of understated social meaning across an extended passage",
    accessibilityText: "An extended canonical Novara Prime listening passage.", sourceReference: "Canonical Novara Prime Chapter 38; Full-Test-only V2 functional question",
    alternateFormGroup: "C2-L-UNMASKING", audioReady: true, audioCatalogEntry: "audio/speechify/C2_master_testB_listening.mp3",
    audioQA: Object.freeze({ transcriptAsset: "audio/transcripts/C2_master_testB_listening.txt", passageTitle: "The Unmasking", evidenceAnchor: "Nobody demands explanations or apologies; the group closes the distance through welcome and shared laughter.", constructAgreement: "Requires discourse synthesis and pragmatic interpretation from the supplied audio.", reviewedAgainstSuppliedScript: true })
  })
]);

const ALL_RUNTIME_ITEMS = Object.freeze([...GATEWAY_ITEMS_RUNTIME, ...QUICK_ITEMS_RUNTIME, ...FULL_ONLY_ITEMS]);
