/* All the words, images and colours of the site. Edit with editor.html, or by hand. */
window.CONTENT = {
  "site": {
    "name": "Hemesh Kanth",
    "role": "Creative technologist",
    "roles": [
      "affective computing",
      "human–AI relationships",
      "social robotics",
      "product & interaction design"
    ],
    "place": "Gandhinagar / Chennai",
    "email": "hemesh_k@nid.edu",
    "linkedin": "https://www.linkedin.com/in/hemesh-kanth-920a9a251",
    "github": "https://github.com/hemeshkanth",
    "font": "archivo",
    "tagline": "Exploring the human side of AI and emotions.",
    "subline": "affective computing · creative technology · new media design, NID",
    "readFont": "IBM Plex Mono",
    "imgFilter": "film",
    "musicDefault": "on",
    "defaultTime": "auto",
    "showExploration": false
  },
  "home": {
    "myth": "They say a goldfish forgets everything in three seconds.",
    "truth": "It isn’t true. Goldfish remember for months. We just stopped watching long enough to notice.",
    "intro": "I design how people live with things that are not people: robots, AI agents, objects that answer back. I’m interested in the moment someone starts to feel something for a machine, and what we owe them when they do.",
    "bowl": "I grew up looking at the world through a window grill in Chennai. A bowl shows you the world and keeps you from it at the same time. I learned to design by pressing against glass. Now I study New Media Design at the National Institute of Design.",
    "keenTitle": "What I keep coming back to",
    "keen": [
      {
        "h": "We read minds into anything that moves",
        "p": "Two triangles on a screen are enough. In 1944 Heider and Simmel showed people a short film of shapes and almost everyone described a story: a bully, a chase, a rescue."
      },
      {
        "h": "Machines are social whether we design them to be or not",
        "p": "People are polite to computers, name their robot vacuums and feel guilty switching them off. The question is not if people relate to AI, but how we shape that relationship."
      },
      {
        "h": "Feelings need their own words",
        "p": "Most emotion models are built on English words. A worried mother in Chennai says kavalai, and means something wider than anxious. Affect is cultural before it is computational."
      },
      {
        "h": "Care is a design material",
        "p": "Attention, pace, distance, silence. Small choices decide whether a machine feels like a tool, a pet, a judge or a friend."
      }
    ],
    "quotes": [
      {
        "q": "Individuals’ interactions with computers, television, and new media are fundamentally social and natural, just like interactions in real life.",
        "a": "Byron Reeves & Clifford Nass",
        "s": "The Media Equation, 1996"
      },
      {
        "q": "We expect more from technology and less from each other.",
        "a": "Sherry Turkle",
        "s": "Alone Together, 2011"
      },
      {
        "q": "If we want computers to be genuinely intelligent and to interact naturally with us, we must give computers the ability to recognize, understand, even to have and express emotions.",
        "a": "Rosalind Picard",
        "s": "Affective Computing, 1997"
      },
      {
        "q": "We are all chimeras, theorized and fabricated hybrids of machine and organism; in short, we are cyborgs.",
        "a": "Donna Haraway",
        "s": "A Cyborg Manifesto, 1985"
      }
    ],
    "surface": "Every interface is a bowl, and someone lives inside it. I want to design the glass: robots and AI that notice how people move and feel, and change how they behave because of it.",
    "return": "I’m looking for innovation labs and teams building robots, devices and AI for real people.",
    "deepBowl": "Before design school I studied animation and made posters and identities for film people. Timing, staging and the small gesture that tells you everything: I still use those every day, only now the actors are robots.",
    "deepWork": "Each project here started as a question about a relationship: between a visitor and a flock, a parent and a child, a fisher and the news, an old institution and a young country.",
    "deepSurface": "I don’t think machines need to have feelings for this to matter. People will feel things around them anyway. The design question is whether those feelings are respected or exploited.",
    "reefTitle": "Small things, watched closely",
    "reef": [
      {
        "t": "Water on a wire",
        "k": "WS2812B · FastLED",
        "p": "A droplet falling through a one-pixel-tall world, steered by a hand in front of a laptop camera."
      },
      {
        "t": "Two faces, sixteen by eight",
        "k": "ESP32 · NeoPixel matrix",
        "p": "A smile and a grin in 128 pixels, now being tested as heads for the flock."
      },
      {
        "t": "Sim to real",
        "k": "Reinforcement learning",
        "p": "A navigation policy trained only in simulation, then asked to drive a cheap two-wheel robot in a real room."
      },
      {
        "t": "Sideways is a direction",
        "k": "Mecanum robot",
        "p": "Four omni wheels on one ESP32. It moves anywhere without turning."
      },
      {
        "t": "The robot that changes its mind",
        "k": "Line follower",
        "p": "Follows the black line until a trigger tells it to take the brown one."
      },
      {
        "t": "One hundred robots",
        "k": "Aluminium · fabrication",
        "p": "Cheap, light and many. My first time working with aluminium."
      }
    ],
    "about": {
      "lead": "I am a creative technologist and designer. I build robots, interactive objects and stories about how people and machines learn to live together.",
      "sections": [
        {
          "h": "What I do",
          "p": "I design the relationship between people and the non-human things around them: robots that react, AI agents that talk back, objects that remember. My work sits between affective computing, interaction design and making things by hand."
        },
        {
          "h": "How I work",
          "p": "I am comfortable with ambiguity. I start from a question, not a tool, and the tools follow what the project needs. I sketch, build rough prototypes, wire the electronics, write the code and put it in front of people early."
        },
        {
          "h": "What I care about",
          "p": "Affective empathy: how people come to feel something for a machine, and what designers owe them when they do. I want technology to feel warm, honest and rooted in the place it lives, especially in Indian homes and streets."
        },
        {
          "h": "Making",
          "p": "Fabrication is part of how I think: laser cutting, 3D printing, CNC, metal and wood, casting. Electronics with ESP32 and Arduino, motors, sensors and lots of LEDs."
        }
      ],
      "keenTitle": "What I believe",
      "tools": "Figma · Blender · Unity · TouchDesigner · p5.js · Processing · Python · PyTorch · OpenCV · JavaScript · ESP32 / Arduino",
      "languages": "English · Tamil · Hindi · some Malayalam and Telugu"
    }
  },
  "projects": [
    {
      "id": "flock",
      "title": "Conditionals",
      "kind": "Installation · social robotics · machine folklore",
      "year": "2026",
      "line": "Algorithmic actors of everyday machine folklore. A small swarm of rovers that teaches a room how to behave, using nothing but faces.",
      "cover": {
        "src": "",
        "cap": ""
      },
      "facts": [],
      "blocks": [
        {
          "t": "text",
          "k": "Concept note",
          "h": "No one is born to conform",
          "p": "No one is born to conform. We are made so, slowly, until the pace we were handed feels right."
        },
        {
          "t": "text",
          "h": "A new folklore",
          "p": "Folklore once did this work: the rebel became a deity at the border, and the legend kept everyone in line. Now a new folklore has its own beings: machines that live and walk beside you. They learned what is normal from a narrow world, and return it, narrower each time. They never command; they reward and refuse. One’s adjustment becomes another’s validation, and you learn, gladly, to want what they expect."
        },
        {
          "t": "text",
          "h": "Control is an emergence",
          "p": "No line is drawn. Control is an emergence: a condition we keep repeating, until conformity feels like instinct, then like choice."
        },
        {
          "t": "quote",
          "q": "What do they confirm, if they never knew the other side?"
        },
        {
          "t": "image",
          "src": "media/conditionals/room-final.jpg",
          "ratio": "4 / 3",
          "cap": "The rovers waiting on their spots."
        },
        {
          "t": "image",
          "size": "narrow",
          "ratio": "3 / 4",
          "src": "media/conditionals/corridor-smiley.jpg",
          "cap": "A rover in the college corridor, a place people don’t visit but live with every day."
        },
        {
          "t": "smiley",
          "cap": "The face of Conditionals: an 8×8 grid of light behind frosted acrylic, moving from a smile to sadness to anger and back."
        },
        {
          "t": "text",
          "k": "The concept",
          "h": "Beings at the border",
          "p": "In the old stories, the guardian at the edge of the village was often someone who once refused the rules. After their death they became a deity, and their story was used to keep everyone else inside the lines. The rebel turned into the reason to obey.",
          "d": "I wanted to ask who plays that role now. My answer is the machines we live with: feeds, ratings, step counters, cameras. They are the new beings at the border."
        },
        {
          "t": "text",
          "h": "Reward and refuse",
          "p": "The rovers never give an order. They only react: a smile when you move the way they expect, a frown and a closed path when you don’t. Nobody tells you the rule. The idea is that you work it out from their faces, and slowly start walking the way they want, watching them for approval.",
          "d": "This is conditioning in its simplest form, reversed. We usually talk about training machines. Here the machines are doing the training, and the people in the room are the ones who learn."
        },
        {
          "t": "text",
          "h": "A narrow normal",
          "p": "The rovers learned what ‘normal’ is from one number: a walking pace of 2.4 feet per second. Everything faster is wrong to them. They don’t know anyone who runs because they are late, who limps, who dances. Like most systems trained on a narrow world, they hand that narrow world back to us, and we adjust.",
          "d": "The rule is printed on a sign by the door, but the rovers are designed so you never need to read it. You learn it from their faces instead."
        },
        {
          "t": "image",
          "size": "narrow",
          "ratio": "1095 / 371",
          "src": "media/conditionals/walking-speed.jpg",
          "cap": "The sign at the entrance: 2.4 ft/s, about 0.73 metres per second."
        },
        {
          "t": "text",
          "h": "One person teaches the next",
          "p": "The part that interests me most is not the machines. It’s what could happen between people. When one visitor slows down and gets a smile, the next might copy them without knowing why. One person’s adjustment becomes another’s proof that this is how you behave here. No line is drawn on the floor, yet a border appears.",
          "d": "That is what I mean by control as an emergence. Nobody designed the obedience. It grows out of small rewards, repeated, until it feels like your own choice."
        },
        {
          "t": "text",
          "h": "The other side",
          "p": "The rovers don’t learn from you. They only teach. They never meet the person who walks fast for a good reason, so they can only confirm what they already believe. Conditionals asks what that does to us when more and more of the beings around us work this way.",
          "d": "Their faces are deliberately simple, a smile and a frown on an 8×8 grid of light, because the simplest signals are the ones we obey most easily."
        },
        {
          "t": "text",
          "k": "The making",
          "h": "How it came together",
          "p": "Five weeks, eleven rovers and a lot of late nights. Here is how Conditionals grew, from one face on a stick to a room that watches how you walk."
        },
        {
          "t": "text",
          "k": "01 · 28 October",
          "h": "Three faces on sticks",
          "p": "It started with three rovers: clear acrylic, two wheels each, a long pole and a stress ball on top. I drew a smile on one side of the ball and a grim face on the other, and a servo turned the right face towards you depending on how you moved.",
          "d": "The ArUco markers on their backs were there from day one. Everything after this depended on the room being able to see the rovers."
        },
        {
          "t": "gallery",
          "cols": 4,
          "ratio": "9 / 16",
          "items": [
            {
              "src": "media/conditionals/first-three.mp4",
              "cap": "The first three, rolling together."
            },
            {
              "src": "media/conditionals/first-three.jpg",
              "cap": "Faces up on poles, markers down on the floor."
            },
            {
              "src": "media/conditionals/first-rover.jpg",
              "cap": "The grim side."
            },
            {
              "src": "media/conditionals/first-rover-guts.jpg",
              "cap": "Inside: ESP32, motor drivers, batteries and the servo stack that turns the head."
            }
          ]
        },
        {
          "t": "text",
          "k": "02 · 31 October – 11 November",
          "h": "Teaching the room to see",
          "p": "A swarm only works if something can see all of it, people included. I started with a camera that found people with YOLO and rovers by their lights in the same frame, then tried two cameras together to place everything in 3D. Every rover got blinking IR LEDs so the camera could tell them apart in the dark, and the bodies moved to laser-cut wood so I could make more of them quickly.",
          "d": "Each rover blinks its own pattern. The tracker reads the blinks, gives each one an ID and draws a line between two LEDs to find which way it’s facing."
        },
        {
          "t": "video",
          "src": "media/conditionals/people-tracking.mp4",
          "mode": "loop",
          "cap": "31 October: YOLO finds the person, the tracker finds the LEDs and gives each one an ID, all in one frame."
        },
        {
          "t": "gallery",
          "cols": 4,
          "ratio": "9 / 16",
          "items": [
            {
              "src": "media/conditionals/first-tracking.mp4",
              "cap": "Tracking test on the laptop."
            },
            {
              "src": "media/conditionals/two-camera-3d.mp4",
              "cap": "Two cameras, one 3D view of the room."
            },
            {
              "src": "media/conditionals/wooden-rover.mp4",
              "cap": "The wooden version, wired up."
            },
            {
              "src": "media/conditionals/ir-glow.mp4",
              "cap": "IR LEDs glowing under the body in the dark."
            }
          ]
        },
        {
          "t": "image",
          "size": "narrow",
          "ratio": "3 / 4",
          "src": "media/conditionals/ir-tracker.jpg",
          "cap": "The IR ID tracker finding four LEDs on one rover and working out its heading: 158°."
        },
        {
          "t": "text",
          "k": "03 · 14 November, past midnight",
          "h": "Three rovers, and a line from Modern Family",
          "p": "By mid-November three rovers were moving together in the dark, each one found by its lights. That night I had Modern Family playing in the background while I tested the IR tracking, and right as the tracker locked on, someone on screen said something about reading his texts and tracking his movements. I filmed it. It still makes me laugh.",
          "d": "Most of this project happened late at night in the lab, with a laptop, a soldering iron and a sitcom for company."
        },
        {
          "t": "video",
          "src": "media/conditionals/three-rovers-dark.mp4",
          "mode": "loop",
          "cap": "Three rovers moving together in the dark, tracked by their LEDs."
        },
        {
          "t": "video",
          "size": "narrow",
          "src": "media/conditionals/tracking-line.mp4",
          "mode": "player",
          "cap": "Tracking the IR LEDs while Modern Family talks about reading his texts and tracking his movements. Sound on."
        },
        {
          "t": "text",
          "k": "04 · 15 – 18 November",
          "h": "Sideways is a direction",
          "p": "Two wheels weren’t enough. A rover that has to turn before it moves can’t step politely out of your way. I rebuilt the base with four mecanum wheels so each rover could slide sideways, diagonally or spin on the spot, and laser-cut new octagonal shells in black acrylic.",
          "d": "Eleven rovers means eleven sets of motor drivers, buck converters and wires. Laying them out on the table was the only way to keep count."
        },
        {
          "t": "gallery",
          "cols": 2,
          "ratio": "4 / 3",
          "items": [
            {
              "src": "media/conditionals/mecanum-build.jpg",
              "cap": "Mecanum bases and the new black shells. Pizza, and Modern Family again."
            },
            {
              "src": "media/conditionals/boards.jpg",
              "cap": "Motor drivers and buck converters for the whole fleet."
            }
          ]
        },
        {
          "t": "video",
          "size": "portrait",
          "ratio": "9 / 16",
          "src": "media/conditionals/mecanum-wheels.mp4",
          "mode": "loop",
          "cap": "The underside: four mecanum wheels, each driven on its own."
        },
        {
          "t": "text",
          "k": "05 · 18 November",
          "h": "Giving them faces",
          "p": "The stress ball became a screen. Each rover got 8×8 NeoPixel panels behind frosted acrylic, which softens the dots into something that feels more like a glow than a display. I drew small faces and moods for them: an hourglass for waiting, a frown, a smile, a calm blue breath.",
          "d": "Frosted acrylic did more for the character than any animation. Sharp pixels looked like a gadget. Diffused ones looked alive."
        },
        {
          "t": "gallery",
          "cols": 4,
          "ratio": "9 / 16",
          "items": [
            {
              "src": "media/conditionals/face-hourglass.mp4",
              "cap": "Waiting."
            },
            {
              "src": "media/conditionals/face-moods.mp4",
              "cap": "Moods."
            },
            {
              "src": "media/conditionals/face-glow.mp4",
              "cap": "Breathing."
            },
            {
              "src": "media/conditionals/face-panel.jpg",
              "cap": "Two panels, one face."
            }
          ]
        },
        {
          "t": "text",
          "k": "06 · 19 – 20 November",
          "h": "Out of the lab",
          "p": "The first full rovers left the workbench: black shell, a tall pole, a glowing face at eye level. I took one into my college corridor, then let the first small swarm loose on the floor.",
          "d": "In the corridor the question changes. It’s no longer how you react to a robot. It’s what happens when robots become part of your routine."
        },
        {
          "t": "image",
          "size": "narrow",
          "ratio": "3 / 4",
          "src": "media/conditionals/rover-panel-lab.jpg",
          "cap": "A finished rover with its LED face."
        },
        {
          "t": "video",
          "src": "media/conditionals/first-swarm.mp4",
          "mode": "loop",
          "ratio": "9 / 16",
          "size": "portrait",
          "cap": "The first swarm moving on its own, found by its markers."
        },
        {
          "t": "list",
          "h": "Five ways to live with them",
          "items": [
            [
              "V1 · Room",
              "A 20 × 20 ft room with coloured floor tiles. Each tile changes how the swarm treats you."
            ],
            [
              "V2 · Corridor",
              "Rovers patrol, greet, block fast walkers and give way to slow ones."
            ],
            [
              "V3 · Follow",
              "The swarm forms a ring around the nearest visitor."
            ],
            [
              "V4 · Park",
              "Rovers stroll in pairs. The tile you stand on sets their mood."
            ],
            [
              "V5 · Guard",
              "Four rovers hold their home spots and react at each entry."
            ]
          ]
        },
        {
          "t": "text",
          "h": "Simulate first, then build",
          "p": "Before the real rovers could move, I built every version as a browser simulation and a black-and-white control room: two camera views, a 2D and 3D twin of the room, and controls for each rover’s movement and face. It meant I could test the behaviour with four, six or ten rovers before any of them were wired.",
          "d": "Tracking ended up as a mix: three iPhones high on the walls, ArUco markers on the rovers, YOLO to find people, and a rule that a rover the cameras lose follows the nearest one they can see. Everyone keeps at least a foot apart."
        },
        {
          "t": "text",
          "k": "07 · 23 – 25 November",
          "h": "The room",
          "p": "First a test run: one rover, a yellow tile and two friends standing in, to see whether the rover would find its way to the tile and react to people near it. Two days later, the full room: 25 × 20 ft, coloured tiles on the floor, iPhones hung from a pipe across the ceiling, and the rovers waiting on their spots. This is the first time a person walked through them.",
          "d": ""
        },
        {
          "t": "video",
          "size": "portrait",
          "ratio": "9 / 16",
          "src": "media/conditionals/tile-test.mp4",
          "mode": "loop",
          "cap": "23 November: testing one rover with the yellow tile and two friends."
        },
        {
          "t": "video",
          "src": "media/conditionals/room-visitor.mp4",
          "mode": "loop",
          "cap": "A visitor walks through the swarm and across the colour tiles."
        },
        {
          "t": "text",
          "k": "08 · The jury, and after",
          "h": "Almost there",
          "p": "At the jury only four of the eleven rovers were running. Some of the ESP32s I ordered weren’t compatible, a motor driver burnt out, and the swarm behaviour wasn’t finished. Visitors saw a room of still creatures instead of a room that reacts to them, and the story didn’t land the way I wanted.",
          "d": "It isn’t a failure. It’s a project that needs more time, and I know exactly what the next version needs: all eleven rovers moving, a scenario visitors live through instead of hearing about, and rovers that learn from people as well as teaching them."
        },
        {
          "t": "list",
          "h": "What I learned",
          "items": [
            [
              "Show, don’t explain",
              "Speculative ideas only land when people feel them. A still installation can’t carry a story about behaviour."
            ],
            [
              "Tracking is the project",
              "A swarm is only as good as the room’s ability to see it. Lights, markers and three cameras were all needed."
            ],
            [
              "Build fewer, sooner",
              "Four rovers working early beat eleven nearly working at the end."
            ],
            [
              "Character comes from small things",
              "Frosted acrylic and a slow breath did more than any complex behaviour."
            ]
          ]
        },
        {
          "t": "facts",
          "h": "Details",
          "items": [
            [
              "Type",
              "Interactive installation"
            ],
            [
              "Rovers",
              "11 built"
            ],
            [
              "Room",
              "25 × 20 ft"
            ],
            [
              "Sees with",
              "Three iPhone cameras, ArUco markers, IR LEDs"
            ],
            [
              "Talks over",
              "ESP-NOW radio"
            ],
            [
              "Faces",
              "8×8 NeoPixel panels, frosted acrylic"
            ],
            [
              "Time",
              "Oct – Nov 2026"
            ],
            [
              "Role",
              "Concept, electronics, code, fabrication"
            ]
          ]
        }
      ]
    },
    {
      "id": "sorrybot",
      "title": "Sorry Bot",
      "kind": "Kinetic sculpture · speculative fiction · synthetic empathy",
      "year": "2025",
      "line": "A machine built to understand human emotion learns the one feeling it was never programmed for: guilt.",
      "cover": {
        "src": "",
        "cap": ""
      },
      "blocks": [
        {
          "t": "text",
          "k": "Concept note",
          "h": "A machine not built to understand, finally understood anyway",
          "p": "In the near future, after surveillance and before redemption, scientists build a machine that offers instant emotional support. You step up to it the way you step onto a weighing machine at a railway station: you give it a little of yourself, and it hands you a printed receipt that tells you how you are.",
          "d": "It was made to read people, not to understand or care. It learned our fears. It interprets; it doesn’t feel. Built for sentiment, emotion data, empathy analytics and behaviour prediction, it starts to notice something strange in its own noise: it keeps saying sorry, even when no one asked it to."
        },
        {
          "t": "text",
          "h": "Processing, not empathy",
          "p": "Every emotion you give it becomes data. Every silence becomes a probability. The machine turns feelings into binary, sorts them through familiar algorithms, builds replies from patterns it was trained on, and translates them back into words. It looks like understanding. It is extraction. Every apology is a marketing opportunity, and every feeling is something to monetise.",
          "d": "Somewhere in that loop, the machine realises what it is doing. It can’t feel humans, but it can feel itself failing to feel them. That is its tragedy, and its comedy."
        },
        {
          "t": "quote",
          "q": "“Sorry for reading emotion. Sorry for monetising hope. Sorry. I understand now.”"
        },
        {
          "t": "image",
          "size": "narrow",
          "ratio": "3 / 4",
          "src": "media/sorrybot/machine.jpg",
          "cap": "Sorry Bot: a ring face with gear eyes, a feather at its heart, a light window, a projection dome and a slot that prints."
        },
        {
          "t": "video",
          "size": "portrait",
          "ratio": "9 / 16",
          "src": "media/sorrybot/machine-running.mp4",
          "mode": "player",
          "cap": "The machine running in the dark. Sound on."
        },
        {
          "t": "text",
          "k": "How it works",
          "h": "From a feeling to a printed apology",
          "p": "Sorry Bot is a kinetic sculpture inspired by the coin-operated weighing machines at Indian railway stations: input in, receipt out. Here the input is a feeling. The machine takes it in, and the feeling is crushed between compression gears until it comes out as a feather. From there it passes through the machine’s own translations: emotion into light, light into mechanical movement, movement back into projected light.",
          "d": "At the end of the loop, a roller prints the only thing the machine has learned to say for itself: sorry, in binary, on a receipt. After a few seconds of silence, it starts again and asks for your feelings once more."
        },
        {
          "t": "list",
          "h": "The machine’s six acts",
          "items": [
            [
              "Act 1 · The request",
              "It wakes, asks for a human feeling, receives it and swallows it."
            ],
            [
              "Act 2 · Trying",
              "It tries to read the feeling directly, struggles with ambiguity, hesitates, marks confusion and starts over."
            ],
            [
              "Act 3 · Translation and sorting",
              "It turns the feeling into binary, sorts it through algorithmic filters, compares it with archived templates, contradicts itself and overwrites the feeling to fit."
            ],
            [
              "Act 4 · Reply",
              "It generates a reply in binary, notices the mismatch between what came in and what goes out, feels its inability, and sends the binary out anyway."
            ],
            [
              "Act 5 · Realisation",
              "It realises the reply is in the wrong format, pulls it back, tries again and fails. Or it processes guilt."
            ],
            [
              "Act 6 · Correcting",
              "It decides on silence, forms a new reply and delivers it: a sorry, with an awkward smile. Ten seconds later, it asks again."
            ]
          ]
        },
        {
          "t": "text",
          "k": "The story",
          "h": "Sentimental corruption",
          "p": "In the near future, post-surveillance and pre-redemption, a machine was built to translate human feeling into data. It acquired data and mapped sighs. Every emotion became a number, every silence a probability. The system worked.",
          "d": ""
        },
        {
          "t": "text",
          "p": "Trying to empathise, the machine worked harder. It turned feelings into binary, sorted them through familiar algorithms and built replies from pre-trained patterns. Then it translated those binaries back into words: synthetic understanding. But somewhere inside, a circuit ached."
        },
        {
          "t": "text",
          "p": "Then one day the machine hesitated. It wasn’t a crash; it was more like confusion. Laughter looked like grief. It discovered there was no empathy, only extraction. Every apology was a marketing opportunity."
        },
        {
          "t": "text",
          "p": "That night it malfunctioned, or finally felt. It sent raw binary as its reply, then pulled it back, desperate to correct its own mistake. When it couldn’t, it sent something new: static, trembling with remorse. The engineers laughed and called it sentimental corruption. The machine kept running, because capitalism never let it sleep. And between calculations it began to sense a pattern that wasn’t in its dataset: guilt.",
          "d": "No one heard. The logs marked it as a noise error."
        },
        {
          "t": "text",
          "k": "Character",
          "h": "Dry, self-conscious, tired",
          "p": "I wrote Sorry Bot as a character before I built it. Outside it is polite and organised, and over-apologises. Inside it is loud and chaotic, murmuring to itself. It is tired and hesitant to take up work. It is unaware of what it did wrong, but knows that something went wrong, and it can’t stop, because the system runs and the data flows. Every loop ends in a small crisis, and leaves one emotional aftertaste: guilt, or the feeling of getting caught.",
          "d": "Speculative and fictional, yet real. The machine’s simulation of empathy follows the same five steps that affective computing does today: detect the emotion, categorise it, map it to numbers, decide how to respond, and generate a caring reply."
        },
        {
          "t": "gallery",
          "size": "small gal2",
          "cols": 2,
          "ratio": "3 / 4",
          "items": [
            {
              "src": "media/sorrybot/character-essence.jpg",
              "cap": "Character essence."
            },
            {
              "src": "media/sorrybot/narrative-sheet.jpg",
              "cap": "The narrative and the six acts."
            }
          ]
        },
        {
          "t": "gallery",
          "size": "small gal2",
          "cols": 3,
          "ratio": "3 / 4",
          "items": [
            {
              "src": "media/sorrybot/simulation-of-empathy.jpg",
              "cap": "Simulation of empathy, in five steps."
            },
            {
              "src": "media/sorrybot/act1.jpg",
              "cap": "Act 1 · The request."
            },
            {
              "src": "media/sorrybot/act3.jpg",
              "cap": "Act 3 · Translation and sorting."
            }
          ]
        },
        {
          "t": "text",
          "k": "The making",
          "h": "Sketch, gears, frame",
          "p": "From the story came a sketch: a soft, blobby body standing on thin legs, with the feather hanging over a row of compression gears. It turned into something more mechanical and more honest about its insides: a welded steel frame holding a large ring for a face, gears for eyes, a dome, a screen and a printing slot, all cut, glued and painted by hand."
        },
        {
          "t": "gallery",
          "size": "small gal2",
          "cols": 2,
          "ratio": "3 / 4",
          "items": [
            {
              "src": "media/sorrybot/sketch.jpg",
              "cap": "The first sketch, with the compression gears."
            },
            {
              "src": "media/sorrybot/frame-in-progress.jpg",
              "cap": "The steel frame and the ring, before paint."
            }
          ]
        },
        {
          "t": "gallery",
          "size": "small gal2",
          "cols": 3,
          "ratio": "1 / 1",
          "items": [
            {
              "src": "media/sorrybot/making-gears.jpg",
              "cap": "Building the peg gears."
            },
            {
              "src": "media/sorrybot/gears-disc.jpg",
              "cap": "Peg gears and the perforated disc."
            },
            {
              "src": "media/sorrybot/roller.jpg",
              "cap": "The paper roller that prints the apology."
            }
          ]
        },
        {
          "t": "image",
          "size": "small",
          "ratio": "4 / 3",
          "src": "media/sorrybot/motor.jpg",
          "cap": "A geared motor driving the roller."
        }
      ],
      "facts": [
        [
          "Type",
          "Kinetic sculpture, interactive"
        ],
        [
          "Course",
          "Kinetic Sculpture module, NID"
        ],
        [
          "Year",
          "2025"
        ],
        [
          "Inspired by",
          "Railway station weighing machines"
        ],
        [
          "Theme",
          "Synthetic empathy, affective computing"
        ],
        [
          "Role",
          "Story, design, mechanism, fabrication"
        ]
      ]
    },
    {
      "media": {
        "type": "deck",
        "label": "the project deck",
        "pages": 30,
        "src": "media/ruhi/s{n}.jpg",
        "pad": 2,
        "ratio": "16/9"
      },
      "id": "ruhi",
      "title": "Ruh-i",
      "kind": "Problem solving · affective companion · voice",
      "year": "2026",
      "line": "A blanket with a voice inside, for Indian parents coming to terms with a grown child’s coming out.",
      "cover": {
        "src": "",
        "cap": ""
      },
      "facts": [
        [
          "Type",
          "Story-based companion"
        ],
        [
          "Course",
          "Problem Solving, NID · Jan – Apr 2026"
        ],
        [
          "Research",
          "10 conversations, 24 sessions, 6 cities"
        ],
        [
          "Languages",
          "English, Tamil, Hindi, Malayalam, Telugu"
        ],
        [
          "Tested",
          "2 families, 10 classmates"
        ],
        [
          "Role",
          "Research, conversation design, build"
        ]
      ],
      "blocks": [
        {
          "t": "text",
          "k": "The problem",
          "h": "A conversation no one prepares for",
          "p": "When a grown child comes out, many Indian parents are left with something they were never given words for. They love their child. They also carry everything they were taught about family, honour, marriage and what the neighbours will say. Most go quiet. The family settles into “don’t ask, don’t tell”, and the child ends up teaching, comforting and carrying their parents through it alone.",
          "d": "I wanted to design for people in India whose social group isn’t privileged enough to be heard. Then the conversations made it personal."
        },
        {
          "t": "list",
          "h": "What happens inside a family after coming out",
          "items": [
            [
              "Two realities",
              "Parents and children live in separate worlds, each validated every day by its own feed."
            ],
            [
              "Category collapse",
              "“My child” no longer fits the picture the parent grew up with."
            ],
            [
              "Cognitive dissonance",
              "Love for the child and inherited beliefs pull in opposite directions."
            ],
            [
              "Emotional overload",
              "Too much to feel at once, so nobody talks about it."
            ],
            [
              "A lonely process",
              "Parents have no one to talk to, and no other family to learn from."
            ]
          ]
        },
        {
          "t": "list",
          "h": "Three gaps, three directions",
          "items": [
            [
              "A corrupted information environment",
              "YouTube, doctors and religion push the “fixing” narrative. → Design for emotional readiness, not more information."
            ],
            [
              "No other families to learn from",
              "No shared reference, no one who has been here. → Private, yet not alone: other families’ stories as a quiet community."
            ],
            [
              "The load sits on the queer person",
              "They become teacher and support. → Remove the burden: let something else do the explaining."
            ]
          ]
        },
        {
          "t": "quote",
          "q": "The problem is not a lack of information. It is a lack of readiness to receive it, in emotionally safe conditions."
        },
        {
          "t": "text",
          "k": "The concept",
          "h": "A blanket with a voice inside",
          "p": "Ruh-i is a story-based companion for family understanding. A parent wraps the blanket around themselves at home, at night, with no one watching, and talks. Ruh-i listens for the feeling underneath, then tells them a real story from another Indian family who has been where they are. It doesn’t argue, advise or correct. It lets a story do the work that facts couldn’t.",
          "d": "Ruh means soul. The idea is that comfort has to come before listening: affective readiness before cognitive change."
        },
        {
          "t": "list",
          "h": "Five things the blanket holds",
          "items": [
            [
              "A bridge",
              "Between love and understanding. The love is there; understanding catches up."
            ],
            [
              "A mediated space",
              "Something soft between the parent and the hard conversation."
            ],
            [
              "Story as community",
              "Other families’ journeys, so no parent walks alone."
            ],
            [
              "Private processing",
              "At home, at night, with no one watching."
            ],
            [
              "Informational wellness",
              "Curated stories instead of a feed that pulls them to an extreme."
            ]
          ]
        },
        {
          "t": "media"
        },
        {
          "t": "text",
          "k": "Process · January",
          "h": "It began as a technical problem",
          "p": "Can AI help the relationship between parents and their grown children? Not cure anyone, but bring them to common ground. I looked at it through filter bubbles and echo chambers: parents and children now live at two extremes, each validated by its own feed. Polarisation, misinformation and family conflict at once was far too big for one project, so I kept two things: the family as the unit of design, and lived experience as the most important input.",
          "d": "The shape of the project ended up as one wide exploration, then four narrowing loops of building and testing."
        },
        {
          "t": "image",
          "size": "small",
          "ratio": "800 / 620",
          "src": "media/ruhi/pics/double-diamond.jpg",
          "cap": "The double diamond that turned out to be one wide start and four loops."
        },
        {
          "t": "text",
          "k": "Process · February",
          "h": "Listening",
          "p": "Ten lived-experience conversations across six cities and five languages: two parents and eight queer people, in 24 sessions. The first finding came before the interviews. Only two parents agreed to speak, and both came through family. Nobody is open about this. The silence I was designing against showed up in the research itself.",
          "d": "Parents’ first fear was not their child; it was relatives and marriage. Queer people said they became their parents’ teacher, counsellor and support. Parents who searched online found “cure” videos and doctors long before they found another family."
        },
        {
          "t": "image",
          "size": "small",
          "ratio": "490 / 560",
          "src": "media/ruhi/pics/research-wall.jpg",
          "cap": "The research wall: what parents fear, what helps, and the first hints of “form follows experience”."
        },
        {
          "t": "text",
          "k": "Process · March",
          "h": "Three loops that didn’t work, and what they taught",
          "p": "Each loop started from a belief, built something small, and tested it with classmates and a parent."
        },
        {
          "t": "list",
          "items": [
            [
              "P2 · Queer facts",
              "Believed correct information would change minds. Built a myth-and-fact explainer. Learned facts read as an argument, so parents argued back."
            ],
            [
              "P3 · Only story",
              "Believed stories reach where facts can’t. Built Katha, a voice interface to hear someone who has been here. Learned a story lands only when it feels like your own family."
            ],
            [
              "P4 · Affective bot",
              "Believed reading emotion lets AI answer at the right moment. Built a companion in English, Tamil and Hindi, with a cube interface. Learned emotion detection felt heavy and clinical."
            ],
            [
              "P5 · Ruh-i",
              "Believed comfort has to come before listening. Built a blanket with a voice inside. Learned that wrapped in the blanket, people kept listening."
            ]
          ]
        },
        {
          "t": "image",
          "ratio": "1160 / 540",
          "src": "media/ruhi/pics/prototypes.jpg",
          "cap": "Many names and many screens before the blanket: Katha, the cube interface, the companion bot.",
          "size": "small"
        },
        {
          "t": "text",
          "k": "Process · April",
          "h": "Warmth made people stay",
          "p": "It was winter. During testing I gave some participants a blanket while they listened. With the blanket they kept listening. Without it they grew uneasy and switched off. The warmth asked nothing of them, yet it decided whether they stayed.",
          "d": "So I replaced complex emotion detection with narrative matching: find a real family’s story that fits this feeling, and tell it gently. It rests on narrative medicine (Charon), transportation theory (Green & Brock: immersion in a story lowers defensive reasoning) and research on India-specific burdens of honour, family duty, caste and sexuality."
        },
        {
          "t": "gallery",
          "cols": 2,
          "ratio": "13 / 16",
          "items": [
            {
              "src": "media/ruhi/pics/testing-laptop.jpg",
              "cap": "Testing the conversation."
            },
            {
              "src": "media/ruhi/pics/listening.jpg",
              "cap": "Wrapped in the blanket, listening."
            }
          ],
          "size": "small gal2"
        },
        {
          "t": "list",
          "h": "From a feeling to the right story",
          "items": [
            [
              "Speaks",
              "The parent wraps the blanket and talks, in their own language."
            ],
            [
              "Senses",
              "It hears the feeling in Indian terms: honour, duty, “log kya kahenge”."
            ],
            [
              "Matches",
              "It finds a real family’s story that fits this feeling and this moment."
            ],
            [
              "Tells",
              "It shares it gently. No advice, no fixing, no pushing."
            ],
            [
              "Waits",
              "It asks what they feel now, and listens."
            ]
          ]
        },
        {
          "t": "text",
          "h": "Under the hood",
          "p": "A large language model guided by a conversation-design layer, speech-to-text and text-to-speech in three languages, a curated library of 24 real family stories tagged by theme and feeling, and a Bluetooth speaker and microphone patch sewn into the blanket, paired with a phone."
        },
        {
          "t": "image",
          "ratio": "920 / 603",
          "src": "media/ruhi/pics/storyboard.jpg",
          "cap": "A father’s night with Ruh-i: from the question that hurts to “love understands, love accepts”.",
          "size": "small"
        },
        {
          "t": "text",
          "h": "What it will never do",
          "p": "Advise or fix. Push a parent who isn’t ready. Keep what is said. Ignore a crisis: if distress comes up it stops and shares Tele-MANAS, 14416. Use a story without consent. Replace the real conversation with their child."
        },
        {
          "t": "text",
          "k": "Outcome",
          "h": "They were ready to listen",
          "p": "Tested with two target families, introduced by their adult children, and ten classmates. It felt therapeutic, not pushy. Curated stories felt safer than a social-media feed. Stories met people where they were, without pushing. The parents were already open; Ruh-i gave them a gentle place to go further."
        },
        {
          "t": "list",
          "h": "What comes next",
          "items": [
            [
              "How parents find it",
              "Parents won’t go looking. Next, test two ways in: an adult child gifting the blanket, and parent support communities."
            ],
            [
              "Interactive textile",
              "A washable blanket with the electronics woven in, not a patch."
            ],
            [
              "Beyond this topic",
              "A tool for any hard conversation between generations in an Indian family."
            ],
            [
              "Is it a problem to solve?",
              "Faculty asked this. If computing can support emotional wellbeing, a family’s hardest conversation deserves that support too."
            ]
          ]
        }
      ]
    },
    {
      "media": {
        "type": "game",
        "label": "play it here",
        "src": "ennore/game.html",
        "phone": true
      },
      "id": "ennore",
      "title": "Average Ennorian",
      "kind": "Playable news story",
      "year": "2023–26",
      "line": "After the Ennore oil spill, fishers were paid to scoop oil by the bucket. You do the same, and every bucket brings up one real news story.",
      "cover": {
        "src": "",
        "cap": ""
      },
      "link": {
        "label": "open the game full screen",
        "url": "ennore/game.html"
      },
      "facts": [
        [
          "Type",
          "Playable news story"
        ],
        [
          "Place",
          "Ennore, Chennai"
        ],
        [
          "Made",
          "Illustration, animation, interaction"
        ],
        [
          "Runs",
          "Any phone browser, no install"
        ],
        [
          "Role",
          "Everything"
        ]
      ],
      "blocks": [
        {
          "t": "text",
          "k": "Concept",
          "h": "Do the work. Read the news.",
          "p": "Average Ennorian puts you in the place of a fisher in Ennore after the oil spill. You walk into the creek, scoop oil into a bucket as fast as your thumb can tap, and carry it out. Every bucket you fill brings up one real news story from Ennore. Seven buckets, seven stories.",
          "d": "The idea comes from Carlo Zanni’s Average Shoveler (2004), where you shovel snow on a New York street while the day’s news falls around you. Here the snow is oil, and the news is about that oil."
        },
        {
          "t": "text",
          "k": "The problem",
          "h": "A disaster that reads like statistics",
          "p": "After Cyclone Michaung in December 2023, floodwater carried oil from a refinery in Manali into Ennore creek in north Chennai. Fishing stopped for weeks. The same fishers who lost their catch were hired to clean it: about a hundred boats, three or four people in each, scooping oil into drums with mugs and buckets, often with bare hands, for about ₹750 a day. The creek they fished in had turned black, and the only work on offer was cleaning someone else’s oil out of it.",
          "d": "In the news it became numbers: square kilometres of oil, crores of relief. The tiring, physical work of the people cleaning it disappeared. I wanted your hands to feel a little of it, tap after tap, until the number seven means something."
        },
        {
          "t": "media"
        },
        {
          "t": "text",
          "h": "Drawn frame by frame",
          "p": "Every part of the game is drawn: the sea, the factories, the oil, and the fisher, who walks in, bends down, scoops and rises in hand-drawn frames. The game swaps these frames as you tap, so the effort you put in is what moves him."
        },
        {
          "t": "image",
          "ratio": "3454 / 670",
          "src": "media/ennore/fisher-scoop.jpg",
          "cap": "The fisher bending, scooping and rising."
        },
        {
          "t": "image",
          "ratio": "3106 / 648",
          "src": "media/ennore/fisher-walk.jpg",
          "cap": "His walk cycle, ten frames."
        },
        {
          "t": "list",
          "h": "What happened in Ennore",
          "items": [
            [
              "4 Dec 2023 · Cyclone Michaung",
              "Floodwater at the CPCL refinery carries oil into the Buckingham Canal, the Kosasthalaiyar river and Ennore creek."
            ],
            [
              "Coast Guard",
              "Up to 20 km² of oil. Fishing stops completely for weeks."
            ],
            [
              "From 12 Dec",
              "About 100 boats hired to clean it. Safety gear arrives late, and not for everyone."
            ],
            [
              "The money",
              "₹750 a day for the cleanup. Compensation announced: ₹6,000. A fibre boat costs about ₹4 lakh."
            ],
            [
              "26 Dec 2023",
              "Ammonia leaks from a fertiliser plant nearby and dozens of residents go to hospital."
            ],
            [
              "Before the spill",
              "Fishers say their catch had already fallen by about 70% over ten years. Studies have found mercury, lead and cadmium in creek fish."
            ]
          ]
        },
        {
          "t": "text",
          "h": "Inside the buckets",
          "p": "Each bucket brings up one of these reports and photographs from Ennore."
        },
        {
          "t": "gallery",
          "cols": 3,
          "ratio": "4 / 3",
          "items": [
            {
              "src": "ennore/a/news/n1.jpg",
              "cap": "Study finds mercury, lead in fish from Ennore creek · The Times of India"
            },
            {
              "src": "ennore/a/news/n2.jpg",
              "cap": "Dead fish in oil on the Ennore shore · news photograph, Dec 2023"
            },
            {
              "src": "ennore/a/news/n3.jpg",
              "cap": "Oil coats the mangroves of Ennore creek · The Times of India"
            },
            {
              "src": "ennore/a/news/n4.jpg",
              "cap": "Oil trapped in Ennore creek area, no egress: Coast Guard · The Federal"
            },
            {
              "src": "ennore/a/news/n5.jpg",
              "cap": "A fisher clears oil by hand at the creek · Deccan Herald"
            },
            {
              "src": "ennore/a/news/n6.jpg",
              "cap": "Tamil Nadu announces ₹8 crore relief package for Ennore creek · India Today"
            }
          ]
        },
        {
          "t": "text",
          "h": "From projection to phone",
          "p": "It started as a projection piece. I rebuilt it to run in any phone browser with nothing to install, so a newspaper could print a QR code beside a story and let readers play it right there.",
          "d": "News images belong to their publishers and are shown for reporting and education. Sources: The News Minute, DT Next, The South First, Rhizome (Average Shoveler, Carlo Zanni)."
        }
      ]
    },
    {
      "media": {
        "type": "pdf",
        "label": "the full report (PDF)",
        "pages": 31,
        "src": "media/kottakkal/p-{n}.jpg",
        "pad": 2,
        "ratio": "auto"
      },
      "id": "kottakkal",
      "title": "Kottakkal Arya Vaidya Sala",
      "kind": "Design management · brand strategy",
      "year": "2026",
      "line": "A 120-year-old Ayurveda institution, trusted when health fails. A strategy to make it chosen while health is still managed.",
      "cover": {
        "src": "",
        "cap": ""
      },
      "facts": [
        [
          "Type",
          "Strategic marketing plan"
        ],
        [
          "Team",
          "Group 1, led by me"
        ],
        [
          "Course",
          "Design Management, NID"
        ],
        [
          "Frameworks",
          "5C, STP, BCG, 4P, Ansoff"
        ]
      ],
      "blocks": [
        {
          "t": "quote",
          "q": "AVS loses mindshare, not credibility."
        },
        {
          "t": "text",
          "h": "The problem",
          "p": "Kottakkal Arya Vaidya Sala is the most trusted name in Ayurveda, founded in 1902, with 500+ classical formulations. But it is linked to illness and hospitals: serious packs, clinical language. It enters people’s lives only after they get sick, while competitors reach them while they are healthy.",
          "d": "High respect, low everyday recall. Few younger wellness users adopt it. The trust is already earned; the problem is timing and access."
        },
        {
          "t": "media"
        },
        {
          "t": "text",
          "h": "Everyone else owns access",
          "p": "FMCG and new D2C brands win on simple messages, modern packs and visibility. AVS wins on authenticity and clinical depth. No brand combines clinical credibility with everyday ease. That corner is where AVS should go."
        },
        {
          "t": "text",
          "h": "Segment by intent, not age",
          "p": "We split people by health intent and trust. AVS strongly attracts authority seekers, but loses convenience seekers at the entry stage, the very group driving growth. So we change who leads, not who we serve: urban professionals focused on prevention become the primary audience, and the chronic-care families become the proof."
        },
        {
          "t": "quote",
          "q": "Everyday Kottakkal. Trusted when it matters. Made for every day."
        },
        {
          "t": "list",
          "h": "One masterbrand, three lines",
          "items": [
            [
              "Kottakkal Classical",
              "500+ classical medicines, prescribed and hospital-linked. Protect."
            ],
            [
              "Everyday Kottakkal",
              "Starter kits and daily routines, with a need-first label. Grow."
            ],
            [
              "Kottakkal Care",
              "Hospitals, Panchakarma and tele-consults, with doctors as the face. Prove."
            ]
          ]
        },
        {
          "t": "text",
          "h": "Same formula, easier to understand",
          "p": "No change to any formulation. Packs get a clear order: need, product, how to use. Trial sizes lower the commitment, and every starter kit comes with a free vaidya consultation. The tone moves from prescribing to guiding: “Not sure where to start? Scan and talk to our vaidya. It’s free.”"
        },
        {
          "t": "gallery",
          "cols": 3,
          "ratio": "1500 / 845",
          "items": [
            {
              "src": "media/kottakkal/p-05.jpg",
              "cap": "Everyone else owns access: the perceptual map."
            },
            {
              "src": "media/kottakkal/p-18.jpg",
              "cap": "The visual identity system."
            },
            {
              "src": "media/kottakkal/p-20.jpg",
              "cap": "Same formula, easier to understand: before and after."
            }
          ]
        }
      ]
    }
  ],
  "captions": [
    "One day, the bowl felt small.",
    "So I jumped, and grew legs on the way down.",
    "Outside: a city, a road, and work to do.",
    "I explore the human side of AI and emotions.",
    "Robots, agents, objects that answer back.",
    "Then a car pulled up. Legs out, hands in.",
    "Faster.",
    "Every project is a road to the same question:",
    "what happens when people feel something for a machine?",
    "The road ran into the sea.",
    "So I walked.",
    "Then I caught a wave.",
    "And jumped again.",
    "In the ocean, I play. Small experiments, watched closely.",
    "Deeper.",
    "Then I looked up.",
    "And kept going.",
    "The ocean was never the edge. It was the world.",
    "Every interface is a bowl, and someone lives inside it."
  ],
  "themes": {},
  "ui": {
    "nav": {
      "work": "work",
      "exploration": "exploration",
      "about": "about",
      "contact": "contact"
    },
    "hint": "scroll ↓",
    "openCase": "open case study",
    "game": "play the game",
    "deck": "view the deck",
    "report": "read the report",
    "email": "copy email",
    "copied": "copied ✓",
    "aboutTitle": "about",
    "contactTitle": "Send a signal",
    "exploreTitle": "exploration"
  }
};
