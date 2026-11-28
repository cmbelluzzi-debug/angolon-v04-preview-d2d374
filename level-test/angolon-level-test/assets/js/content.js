/* AngolOn Level Test V2 — LOCKED CONTENT
   Wording, choices and answer keys are taken verbatim from
   02_READING_CONTENT_LOCK.txt and 03_LISTENING_CONTENT_LOCK.txt.
   Do not edit without updating those source documents. */

var CONTENT = {

  intro: {
    id: 'R0',
    kind: 'reading',
    step: 'Introduction',
    title: 'Welcome to the World of Bobul',
    blocks: [
      { type: 'p', text: 'You are about to enter Bobul, a fantasy world inspired by experiences from the real life of Chris Belluzzi.' },
      { type: 'img', src: 'assets/img/04-Welcome-to-Bobul.jpeg', alt: 'Welcome to Bobul — the world of Bobul seen from space, showing its major continents.', caption: 'Bobul — the world, with its three major continents.' },
      { type: 'p', text: 'Bobul is a large fantasy world with three major continents. One of these continents is Urvara. Inside Urvara is the country of Novara. Inside Novara is the city of Torkvara. In Torkvara is Prime Academy, one of the central places in the story and where many of the events you will encounter take place.' },
      { type: 'path', text: 'Bobul → Urvara → Novara → Torkvara → Prime Academy' },
      { type: 'img', src: 'assets/img/05-Torkvara-Map.jpeg', alt: 'Map of Torkvara showing Prime Academy, the Culture House (Flowpoint), the Tower of Torkvara and other locations.', caption: 'Torkvara — the city in Novara where Prime Academy stands.' },
      { type: 'p', text: 'The story you are entering is called The Legend of Novara Prime. It is the third book in a larger story, but you do not need to read the earlier books or know anything about Bobul before taking this test.' },
      { type: 'p', text: 'Many of the characters and events in the story are fantasy versions of real people, relationships, places, and experiences from Chris’s life.' },
      { type: 'p', text: 'At the center of the story is a struggle between the Light and the darkness.' },
      { type: 'p', text: 'An important idea in this world is the Bond. A Bond represents a deep connection that is part of who someone is. The darkness works through division. It uses fear, anger, pride, pain, and broken relationships to separate people. These broken places are connected to something called the Fracture.' },
      { type: 'p', text: 'The Light works differently. It is connected to truth, courage, love, unity, and choosing what is right.' },
      { type: 'img', src: 'assets/img/02-Chrisler-and-Cini-Mini.jpeg', alt: 'The Chrisler standing with his staff beside the cat Cini Mini, with the Tower of Torkvara behind them.', caption: 'The Chrisler and Cini Mini.' },
      { type: 'p', text: 'The Chrisler is one of the central characters. After receiving a mysterious Staff, he becomes involved in events connecting Prime Academy, Flowpoint, his students, and the Tower of Torkvara.' },
      { type: 'p', text: 'Next, you will read and listen to short excerpts from The Legend of Novara Prime.' },
      { type: 'p', text: 'You do not need to understand every word. Simply read, listen, and answer the questions based on what you understand.' }
    ],
    questions: [
      { id: 'R0-Q1', q: 'Where is Novara?', choices: ['It is a country in Urvara.', 'It is another name for Bobul.', 'It is a continent.', 'It is the name of the third book.'], answer: 0 },
      { id: 'R0-Q2', q: 'Where does much of this story take place?', choices: ['Torkvara.', 'Everywhere in Bobul.', 'Only inside Prime Academy.', 'Urvara City.'], answer: 0 },
      { id: 'R0-Q3', q: 'What does the darkness mainly work through?', choices: ['Division.', 'Travel.', 'Education.', 'Technology.'], answer: 0 }
    ]
  },

  reading: [
    {
      id: 'R1',
      kind: 'reading',
      step: 'Reading 1',
      title: 'The Academy',
      source: 'The Legend of Novara Prime — Chapter 4',
      passage: [
        'The academy stood near the edge of town.',
        'The Chrisler approached the gate.',
        'A woman stood near the entrance. She was older than most of the teachers he would later meet, with the kind of posture that made it clear she had spent years protecting children from problems before those problems had time to grow. Her face was not unkind, but it was guarded. She looked at the Chrisler the way a person looks at something that might be harmless but should not be allowed inside until proven so.',
        'Her eyes moved first to the staff, then to the ukulele, then to his face.',
        '“Do you have business here?” she asked in Novarian.',
        '“Yes,” the Chrisler answered in Novarian. “I’m here to meet with Nati.”',
        'The woman studied him more carefully.',
        '“Nati isn’t here.”',
        'The Chrisler blinked.',
        '“I believe she’s expecting me.”',
        '“I don’t think that’s true.”',
        'For a moment neither of them moved.',
        'The Chrisler had learned Novarian well. The Matriarch had made sure of that. But there was always something slightly unusual about the way he spoke. The words were correct. The grammar was correct. Yet something about it felt unfamiliar, like someone using the language from the outside.',
        'The woman noticed.',
        'Her eyes moved again to the staff.',
        'The Chrisler understood what she was seeing: a strange man carrying a staff and a musical instrument, standing outside a school and claiming to have a meeting with the Director.',
        'Without saying anything, he stepped to the side and rested the staff against the fence.',
        'The woman watched him do it.',
        '“I’m starting a youth center,” he said. “I came to talk with Nati about it.”',
        'Something shifted in her expression. The strange phrasing. The accent. The staff. The ukulele. The pieces finally fit together.',
        '“You aren’t from Novara.”',
        'The Chrisler smiled.',
        '“No.”',
        'She nodded slowly.',
        '“Alright.”',
        'She stepped aside.',
        '“You can go in.”'
      ],
      questions: [
        { id: 'R1-Q1', q: 'Why did the Chrisler come to the academy?', choices: ['To talk with Nati about starting a youth center', 'To sell his ukulele', 'To collect a student', 'To repair the gate'], answer: 0 },
        { id: 'R1-Q2', q: 'Why was the woman suspicious at first?', choices: ['His appearance and story seemed unusual', 'She knew he had broken a rule', 'Nati had warned her about him', 'He refused to speak to her'], answer: 0 },
        { id: 'R1-Q3', q: 'What helped the woman understand the situation?', choices: ['He explained why he was there and she realized he was not from Novara', 'Nati called her', 'He played a song', 'A student recognized him'], answer: 0 },
        { id: 'R1-Q4', q: 'What happened at the end?', choices: ['She allowed him to enter', 'She sent him home', 'He decided to leave', 'Nati arrived at the gate'], answer: 0 }
      ]
    },
    {
      id: 'R2',
      kind: 'reading',
      step: 'Reading 2',
      title: 'Flowpoint Begins',
      source: 'The Legend of Novara Prime — Chapter 3',
      image: { src: 'assets/img/03-Castle-of-the-Chrisler.jpeg', alt: 'An old stone house inside castle walls above the town of Torkvara at sunset.', caption: 'Old stone and old walls above Torkvara.' },
      passage: [
        'The meeting was small, but it was not nothing.',
        'Three people stood inside the Matriarch’s house, and for the Chrisler, that was enough.',
        'The house was not like the rest of Torkvara. Most of the buildings around it belonged to the newer part of town. New roads. New homes. New ideas. But the Matriarch’s house looked as though it had wandered out of another age and decided to stay.',
        'It stood among the newer buildings like a forgotten castle from a fairy tale, older than everything around it, held together with a kind of quiet strength that made it feel as if it remembered more than it said.',
        'The Chrisler had lived there when he first arrived. The Matriarch had taken him in, taught him the language of Novara, and shown him the way things were understood beneath the surface.',
        'Now she was allowing him to use the space. Not because she fully believed in what he was building. Because she allowed it.',
        'That was enough.',
        'He had invited more people, but only two came.',
        'Tina and Detti.',
        'They stood with him now in the old room, without performance or excitement. Just presence.',
        '“We build a place people can come to,” the Chrisler said.',
        'Tina leaned forward slightly.',
        '“How?”',
        'The Chrisler looked around the room, then back at them.',
        '“We start.”',
        'Detti waited, watching him carefully.',
        'The Chrisler added, “I know the leaders of both sides. The mayor and the one who ran against him. They both know me.”',
        'Tina reacted immediately.',
        '“No.”',
        'The Chrisler looked at her.',
        '“This place is already divided,” she said. “If you bring both sides into this, it won’t stay clean. They won’t come together. They’ll bring their fight with them.”',
        'The Chrisler did not move.',
        '“This isn’t about them. It’s for the people here. They can come as people, not as sides.”',
        'The room became quiet.',
        'Then the Matriarch spoke.',
        '“We’ve seen this before.”',
        'They turned toward her.',
        'She remained still, her hands folded, her face calm in the way that made people listen whether they wanted to or not.',
        '“It often begins this way,” she said. “Something good. Something meant to bring people together.”',
        'She looked from Tina to Detti, then finally to the Chrisler.',
        '“And then something enters it quietly. Slowly. It divides what was never meant to be divided.”'
      ],
      questions: [
        { id: 'R2-Q1', q: 'What does the Chrisler want to create?', choices: ['A place where people can come together', 'A political campaign', 'A new school', 'A private house'], answer: 0 },
        { id: 'R2-Q2', q: 'Why is Tina worried?', choices: ['She thinks the two sides will bring their conflict into Flowpoint', 'She thinks the building is too old', 'She does not know the Chrisler', 'She wants to leave Torkvara'], answer: 0 },
        { id: 'R2-Q3', q: 'How does the Chrisler respond to Tina?', choices: ['He says people can come as people, not as political sides', 'He agrees to invite only one side', 'He cancels the idea', 'He asks the Matriarch to decide'], answer: 0 },
        { id: 'R2-Q4', q: 'What is the Matriarch warning them about?', choices: ['Something good can slowly become divided', 'The house may fall down', 'The mayor will close Flowpoint', 'Tina and Detti will leave'], answer: 0 }
      ]
    },
    {
      id: 'R3',
      kind: 'reading',
      step: 'Reading 3',
      title: 'Too Close',
      source: 'The Legend of Novara Prime — Chapter 27',
      passage: [
        'When the meeting ended, he took Ezra home.',
        'The next morning he brought him to Prime Kids instead.',
        'At first Ezra resisted.',
        'Then something surprising happened.',
        'He started doing better.',
        'Not perfectly.',
        'But better.',
        'The angry outbursts became less frequent.',
        'The fighting slowed down.',
        'The Chrisler wasn’t sure why.',
        'Maybe Ezra simply needed more attention.',
        'Maybe he needed structure.',
        'Maybe he just needed to be close to people who cared about him.',
        'Whatever the reason, the improvement was real.',
        'A few days later the Chrisler made another decision.',
        'This time he brought Beni too.',
        'If something was happening in Torkvara, he wanted his boys close.',
        'The strange thing was that he wasn’t the only one noticing changes.',
        'Porcupine continued becoming more human.',
        'The creature spoke more often now.',
        'Mostly complaints.',
        'Mostly insults.',
        'Mostly anger.',
        'The mention of the Light still triggered immediate hostility.',
        'Gangle remained absent.',
        'The server continued growing.',
        'Doni continued helping.',
        'New students arrived almost every week.',
        'Murka conversations filled the channels.',
        'Projects spread.',
        'Ideas spread.',
        'Friendships spread.',
        'The Chrisler should have been happy.',
        'Instead he felt uneasy.',
        'One afternoon he sat staring at the server on his phone while students worked around him.',
        'Doni had just posted another update.',
        'A student from Novara City was helping another student from Torkvara.',
        'Someone else was sharing Murka phrases.',
        'Someone was helping with homework.',
        'The community was growing.',
        'The bonds were growing.',
        'The connections were growing.',
        'That was when the thought hit him.',
        'The darkness attacked fractures.',
        'The Light created unity.',
        'If the darkness hated the Light, it wouldn’t simply attack people.',
        'It would attack whatever brought people together.',
        'The server.',
        'The friendships.',
        'The community.',
        'The people building those things.',
        'The Chrisler slowly lowered the phone.',
        'For the first time, he felt genuinely worried.',
        'Not for himself.',
        'For the others.',
        'Especially the ones carrying the most responsibility.',
        'Especially the ones helping hold everything together.'
      ],
      questions: [
        { id: 'R3-Q1', q: 'What happened after Ezra started going to Prime Kids?', choices: ['His angry outbursts and fighting became less frequent', 'He immediately became perfect', 'He stopped attending school completely', 'He became more aggressive'], answer: 0 },
        { id: 'R3-Q2', q: 'Does the Chrisler know exactly why Ezra improved?', choices: ['No; he considers several possible reasons', 'Yes; Doni explains it', 'Yes; Ezra tells him', 'No; he believes the improvement is imaginary'], answer: 0 },
        { id: 'R3-Q3', q: 'Why does the growing server make the Chrisler uneasy?', choices: ['It brings people together, which may make it a target of the darkness', 'It is becoming too expensive', 'Nobody is using it', 'He wants students to stop helping each other'], answer: 0 },
        { id: 'R3-Q4', q: 'What is the Chrisler most worried about at the end?', choices: ['The people helping hold the community together may be in danger', 'Losing his phone', 'Ezra refusing to use the server', 'Doni leaving Novara City'], answer: 0 }
      ]
    }
  ],

  listening: [
    {
      id: 'L1',
      kind: 'listening',
      step: 'Listening 1',
      title: 'Bringing It Home',
      audio: 'assets/audio/01-Bringing-It-Home.mp3',
      questions: [
        { id: 'L1-Q1', q: 'What followed the students?', choices: ['A strange animal', 'A teacher', 'A car', 'Another class'], answer: 0 },
        { id: 'L1-Q2', q: 'What was unusual about the animal?', choices: ['It seemed to listen and watch people', 'It could speak English', 'It carried a book', 'It ran away immediately'], answer: 0 },
        { id: 'L1-Q3', q: 'What did Ghost think?', choices: ['Something was not right', 'The animal was hungry', 'They should return to the market', 'Nothing unusual was happening'], answer: 0 }
      ]
    },
    {
      id: 'L2',
      kind: 'listening',
      step: 'Listening 2',
      title: 'The Gathering Flame',
      audio: 'assets/audio/02-The-Gathering-Flame.mp3',
      questions: [
        { id: 'L2-Q1', q: 'What happened when the council voted?', choices: ['The original flag design won', 'Gangle’s design won', 'They cancelled the flag', 'Nobody voted'], answer: 0 },
        { id: 'L2-Q2', q: 'Why was Gangle also upset?', choices: ['Gangle heard others talking about a trip Gangle could not attend', 'The Fire Ceremony was cancelled', 'David destroyed the flag', 'The Chrisler refused to speak'], answer: 0 },
        { id: 'L2-Q3', q: 'What did the Chrisler realize?', choices: ['The flag argument was not Gangle’s only problem', 'Gangle did not want to join the group', 'Friday was the wrong day', 'The council needed another vote'], answer: 0 }
      ]
    },
    {
      id: 'L3',
      kind: 'listening',
      step: 'Listening 3',
      title: 'The Pattern',
      audio: 'assets/audio/03-The-Pattern.mp3',
      questions: [
        { id: 'L3-Q1', q: 'What were Oman and the Chrisler doing?', choices: ['Studying information they had collected', 'Planning a school trip', 'Building the tower', 'Looking for Gangle'], answer: 0 },
        { id: 'L3-Q2', q: 'What did Oman mean by “comparing the patterns”?', choices: ['Gangle and Porcupine showed some similar behavior', 'Gangle and Porcupine were the same person', 'Their drawings looked the same', 'They lived in the same place'], answer: 0 },
        { id: 'L3-Q3', q: 'What happened to both Gangle and Porcupine as conflict increased?', choices: ['They became more isolated', 'They became more popular', 'They left Torkvara together', 'They forgot what happened'], answer: 0 },
        { id: 'L3-Q4', q: 'What larger idea was Oman beginning to see?', choices: ['The darkness may grow where Bonds break', 'The tower caused every argument', 'The Light was disappearing permanently', 'The records were unrelated'], answer: 0 }
      ]
    },
    {
      id: 'L4',
      kind: 'listening',
      step: 'Listening 4',
      title: 'The Final Expedition',
      audio: 'assets/audio/04-The-Final-Expedition.mp3',
      questions: [
        { id: 'L4-Q1', q: 'Who was missing from the group?', choices: ['Gangle', 'Doni', 'Oman', 'Ghost'], answer: 0 },
        { id: 'L4-Q2', q: 'How had the darkness entered the system?', choices: ['Through the connection', 'By understanding the server code', 'Through the Chronicles', 'Through Doni’s flash drive'], answer: 0 },
        { id: 'L4-Q3', q: 'What was the group’s basic plan?', choices: ['Cut off the compromised connection and rebuild from a clean copy', 'Destroy every computer', 'Leave the tower permanently', 'Send Gangle a message'], answer: 0 },
        { id: 'L4-Q4', q: 'What does the ending suggest?', choices: ['The darkness became aware of the group', 'The danger had completely ended', 'The tower disappeared', 'Everyone returned to Flowpoint'], answer: 0 }
      ]
    }
  ]
};
