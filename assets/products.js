/* All products shown on labs.navgurukul.org.
   To add a product: add one entry here, then copy one detail folder (e.g. /ella/)
   to /<id>/ and change the title, description and og tags in its <head>.
   url   = where the card goes (detail page, or /sts/)
   link  = the tracked button link on the detail page
   type  = "app" (Play Store), "web" (website) or "infra"
   Every claim here comes from the product's Play Store listing, its website,
   or NavGurukul's product data pack. Don't add numbers or claims that aren't there. */
window.NG_CONTACT = "pooja.b@navgurukul.org";

window.NG_PRODUCTS = [
  {
    id: "sts",
    name: "STS (Speech-to-Speech)",
    tagline: "Voice AI at roughly the cost of text.",
    image: "/images/sts.png",
    type: "infra",
    url: "/sts/"
  },

  {
    id: "ella",
    name: "Ella",
    tagline: "Speak English out loud with an AI tutor.",
    image: "/images/ella.jpg",
    type: "app",
    url: "/ella/",
    cta: "Get it on Google Play",
    link: "https://play.google.com/store/apps/details?id=org.navgurukul.ellatutor&referrer=utm_source%3Dlabs_navgurukul%26utm_medium%3Dwebsite%26utm_campaign%3Ddistribution_campaign_ng%26utm_content%3Della",
    headline: "Speak English out loud, every day, with an AI tutor.",
    lede: "Ella is NavGurukul's AI English speaking tutor for learners in India. Learners talk to Ella out loud at their own level, and after every talk they see what went well and one thing to say better.",
    why: "Speaking English gets easier the more you speak it. But many learners have no one around them who speaks English, and a classroom rarely gives each learner time to talk. Ella gives every learner a patient partner to practise with, as often as they like, and a safe place to make mistakes.",
    steps: [
      ["A short first chat", "Ella finds the learner's level, from Pre-Beginner to Fluent, and pitches every talk after that at it."],
      ["Pick a topic and talk", "Each day Ella suggests a topic, from cricket to the day's news, or the learner picks one. She listens, replies and asks more, like a friend would."],
      ["Stuck? Mix in Hindi", "Learners can say a word in Hindi or Hinglish, and Ella keeps the conversation going in English."],
      ["See how it went", "After each talk, Ella shows what went well and one thing to say better."]
    ],
    features: [
      ["Picture talk", "Describe what you see in a picture."],
      ["News talk", "Today's news, told at the learner's level."],
      ["Interview practice", "Answer real interview questions and get one clear tip after each answer."],
      ["Role-plays", "Everyday situations, like bargaining at a market stall, with goals and badges."],
      ["Say it in English", "See an everyday sentence in Hindi and say it in English."],
      ["A daily habit", "Streaks, XP and a daily reminder. Learners can share their streak with a teacher from the app."]
    ],
    facts: [
      ["Works on", "Android and Windows laptops"],
      ["Learners can speak in", "English, Hindi or Hinglish"],
      ["Levels", "Pre-Beginner to Fluent"],
      ["Privacy", "The learner's voice is turned into text on their device, and only the words are sent"]
    ],
    orgs: "Running an English or employability programme? Try Ella with one batch of learners for 4 weeks. We'll help you set it up and share weekly usage with your team. Ella's models for other Indian languages are trained, so a language can be added for your learners.",
    faq: [
      ["Do learners have to speak only in English?", "No. When they get stuck, they can mix in Hindi or Hinglish, and Ella keeps the conversation going in English."],
      ["Which devices does Ella work on?", "Android phones and Windows laptops."],
      ["Is it suitable for young learners?", "Yes. Conversations stay suitable for young learners."],
      ["Can a teacher follow a learner's practice?", "Learners can share their streak with a teacher using the share icon in the app."]
    ]
  },

  {
    id: "word-power",
    name: "Word Power",
    tagline: "New English words, with Hindi meanings and audio.",
    image: "/images/word-power.jpg",
    type: "app",
    url: "/word-power/",
    cta: "Get it on Google Play",
    link: "https://play.google.com/store/apps/details?id=org.navgurukul.wordpower&referrer=utm_source%3Dlabs_navgurukul%26utm_medium%3Dwebsite%26utm_campaign%3Ddistribution_campaign_ng%26utm_content%3Dword_power",
    headline: "The 1,000 English words people use most, a few minutes a day.",
    lede: "Word Power helps learners build the English vocabulary they need for school, interviews and work, with a Hindi meaning and audio for every word.",
    why: "One reason learners freeze while speaking English is simple: the word just doesn't come. Word Power focuses on the words learners will actually use, and brings each one back until it sticks.",
    steps: [
      ["A 2-minute level check", "It skips the words a learner already knows, so every word learnt is new."],
      ["Learn a word", "Each word has a Hindi meaning, a simple English definition and an example sentence, all read aloud."],
      ["Practise it", "Questions grow with the learner: from picking the meaning, to filling a gap, to writing their own sentence."],
      ["Review at the right time", "Words about to be forgotten come first, and missed words come back until they're right."]
    ],
    features: [
      ["Hindi meanings", "A Hindi meaning next to a simple English definition, so the word is understood the first time."],
      ["Audio for everything", "Every word and example sentence is read aloud, with a slower voice if needed."],
      ["Smart reviews", "Words come back just before they'd be forgotten, so a few minutes a day adds up."],
      ["8 word groups", "1,000 words grouped from everyday words to work and money."],
      ["Talk with Ella", "One tap on \u201cTalk about these words\u201d opens a conversation with Ella to say the new words out loud."],
      ["Keeps learners coming back", "Badges, streaks and a word of the day. Learners can share their progress on WhatsApp."]
    ],
    facts: [
      ["Words", "1,000, in 8 groups"],
      ["Meanings in", "Hindi"],
      ["Internet", "Works offline"],
      ["Sign-up", "No account, no sign-up and no ads"]
    ],
    orgs: "Running a school, reading or skilling programme? Try Word Power with one batch of learners for 4 weeks. It works offline, needs no sign-up, and pairs with Ella for speaking practice.",
    faq: [
      ["Does it need the internet?", "No. Word Power works offline."],
      ["Do learners need an account?", "No. There is no account and no sign-up."],
      ["Are there ads?", "No."],
      ["How much time does it take?", "A few minutes a day. Reviews are timed so words stick without long sessions."]
    ]
  },

  {
    id: "grammar-power",
    name: "Grammar Power",
    tagline: "English grammar, explained in your own language.",
    image: "/images/grammar-power.jpg",
    type: "app",
    url: "/grammar-power/",
    cta: "Get it on Google Play",
    link: "https://play.google.com/store/apps/details?id=org.navgurukul.grammarpower&referrer=utm_source%3Dlabs_navgurukul%26utm_medium%3Dwebsite%26utm_campaign%3Ddistribution_campaign_ng%26utm_content%3Dgrammar_power",
    headline: "English grammar, explained in the language you think in.",
    lede: "Grammar Power explains every rule in English, Hinglish, Hindi, Marathi or Gujarati, so it makes sense the first time. Learners can switch language any time.",
    why: "\u201cIs it has gone or had gone?\u201d For many learners, one doubt like that is enough to stay quiet. Grammar is usually taught in English, the very language they are still learning. Grammar Power explains it in theirs.",
    steps: [
      ["A short level test", "Learners start in the right place."],
      ["Short lessons", "Each rule is explained in the learner's language, and every example sentence is read aloud."],
      ["Practise", "Fill in the blank, find the mistake, choose the correct sentence, and Hindi to English."],
      ["Fix mistakes", "Questions a learner gets wrong come back in daily practice until they're right."]
    ],
    features: [
      ["30 lessons, 4 levels", "Starter, Basic, Everyday and Confident."],
      ["Everything that trips learners up", "All 12 tenses, modals, active and passive voice, direct and indirect speech, conditionals and question tags."],
      ["Common mistakes", "The mistakes Indian learners make most often, and how to fix them."],
      ["450 practice questions", "Plus full grammar tests."],
      ["Tests for exams", "For school exams, competitive exams like SSC and bank exams, and job interviews."],
      ["Five languages", "English, Hinglish, Hindi, Marathi and Gujarati. Switch any time."]
    ],
    facts: [
      ["Lessons", "30, in 4 levels"],
      ["Practice", "450 questions and full tests"],
      ["Explained in", "English, Hinglish, Hindi, Marathi or Gujarati"],
      ["Internet", "Works offline after the first download, with no ads"]
    ],
    orgs: "Teaching English or preparing students for exams and interviews? Try Grammar Power with one batch of learners for 4 weeks. Explanations come in five languages, and it works offline after the first download.",
    faq: [
      ["Which languages are the explanations in?", "English, Hinglish, Hindi, Marathi and Gujarati. Learners can switch any time."],
      ["Does it work offline?", "Yes, after the first download."],
      ["Does it help with exams?", "It has grammar tests for school exams, SSC and bank exams, and job interviews."],
      ["Are there ads?", "No."]
    ]
  },

  {
    id: "ai-interviewer",
    name: "AI Interviewer",
    tagline: "Practise job interviews before the real one.",
    image: "/images/ai-interviewer.jpg",
    type: "web",
    url: "/ai-interviewer/",
    cta: "Open website",
    link: "https://zoe.zuvy.org/?utm_source=labs_navgurukul&utm_medium=website&utm_campaign=distribution_campaign_ng&utm_content=ai_interviewer",
    headline: "Practise job interviews before the real one.",
    lede: "Zoe, NavGurukul's AI Interviewer, lets students take mock interviews based on their resume, skills and the job they want, and then shows them how they did.",
    why: "Many students walk into their first real interview without ever having practised one. Zoe gives them a safe place to practise, as many times as they need, and clear feedback on what to work on.",
    steps: [
      ["Open Zoe", "It runs in the browser on a laptop, with nothing to install."],
      ["Set up the interview", "Questions are based on the student's resume, skills and the job description."],
      ["Answer", "Students answer by speaking or by typing."],
      ["Get feedback", "Zoe evaluates answers, communication and technical depth, shows strengths and suggests what to improve."]
    ],
    features: [
      ["Practice Interview", "Simulate a real interview and get evaluated. Takes 10\u201330 minutes."],
      ["ResumeBuddy", "Create a professional resume tailored to the job you want, with AI assistance. Takes 5\u201310 minutes."],
      ["Mentor Guided Session", "Learn at your own pace with an AI mentor who teaches, gives hints and guides you through concepts."],
      ["Technical questions", "Practise the technical questions that come up in tech interviews."]
    ],
    facts: [
      ["Works on", "A web browser on a laptop"],
      ["Answer by", "Speaking or typing"],
      ["Interview length", "10\u201330 minutes"],
      ["Feedback on", "Answers, communication and technical depth"]
    ],
    orgs: "Preparing students for placements? Let your batch practise interviews with Zoe before the real ones. Talk to us about setting it up for your students.",
    faq: [
      ["Do I need to install anything?", "No. Zoe opens in the browser."],
      ["Can I answer by typing?", "Yes. You can answer by speaking or by typing."],
      ["What does the feedback cover?", "Your answers, your communication and your technical depth, with strengths and areas to improve."]
    ]
  },

  {
    id: "zuvy",
    name: "Zuvy",
    tagline: "Learn tech skills online, from anywhere in India.",
    image: "/images/zuvy.jpg",
    type: "web",
    url: "/zuvy/",
    cta: "Open website",
    link: "https://zuvy.org/?utm_source=labs_navgurukul&utm_medium=website&utm_campaign=distribution_campaign_ng&utm_content=zuvy",
    headline: "Learn tech skills online, from anywhere in India.",
    lede: "Zuvy is NavGurukul's digital learning platform. It helps students from underserved communities build technical skills and prepare for careers in tech.",
    why: "Good tech training is often far away, or out of reach, for students from underserved communities. Zuvy brings structured courses, live classes and mentors online, so students can learn wherever they are.",
    steps: [
      ["Join a course", "Structured courses and industry-focused training."],
      ["Learn live", "Attend live classes and use the learning materials."],
      ["Build", "Complete assignments and work on practical projects."],
      ["Get support", "Mentors help students understand concepts and improve."]
    ],
    features: [
      ["Courses that lead to jobs", "Python, Java, Data Structures and Algorithms, Web Development and Artificial Intelligence."],
      ["Live classes", "Learn with an instructor, online."],
      ["Projects", "Assignments and practical projects to build real skills."],
      ["Mentorship", "Learning support from mentors along the way."],
      ["Bootcamps", "Industry-ready bootcamps for learners."],
      ["For organisations", "AI-powered learning platforms (LMS) for organisations."]
    ],
    facts: [
      ["Subjects", "Python, Java, DSA, Web Development, AI"],
      ["Format", "Live online classes, materials, assignments and projects"],
      ["For", "Learners, and organisations that need a learning platform"],
      ["Powered by", "NavGurukul"]
    ],
    orgs: "Want a learning platform for your organisation, or a tech bootcamp for your students? Talk to us about Zuvy.",
    faq: [
      ["What can I learn on Zuvy?", "Python, Java, Data Structures and Algorithms, Web Development and Artificial Intelligence."],
      ["Are the classes live?", "Yes. Students attend live classes, along with learning materials, assignments and projects."],
      ["Can organisations use Zuvy?", "Yes. Zuvy offers AI-powered learning platforms (LMS) for organisations."]
    ]
  }
];
