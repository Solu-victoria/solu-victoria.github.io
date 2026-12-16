/* ============================================================
   CONTENT FILE. Edit the text here; the pages build from it.
   Anything in [SQUARE BRACKETS] is a placeholder to replace.
   `themes` are shown publicly as research connections.
   ============================================================ */
window.PROJECTS = [
{
 slug:"learning-with-rl", cat:"research", title:"Learning with RL",
 status:"Ongoing research · HiPIC Lab, University of Nigeria",
 summary:"Reinforcement learning that adapts teaching decisions to individual learners while it keeps learning about how their states change.",
 themes:["Personalised AI tutoring","Estimating partly observable human states","How AI decisions shape learners over time"],
 motivation:"Some concepts feel hard only because nobody explained them in a way that fits the learner. In a large class, one teacher cannot watch every learner and adapt at the same time, and even with conversational AI, learners often have to tell the system how to explain things to them.",
 problem:"How can an educational AI move from static learner profiles to continuous learner-state modelling, when states such as engagement or fatigue can only be inferred from observable signals?",
 contribution:"I built the simulated student environment and the training pipeline, designed the rewards and learner-state representations, and ran the experiments. Supervisor: Prof. Collins N. Udanor. [ADD: any collaborators or specific contributions you want credited]",
 method:["Gym-compatible simulated learner with knowledge, engagement and fatigue states, and several learner profiles.","First experiments with Deep Q-Networks: adjust difficulty, give hints, suggest breaks.","Later experiments with PPO and a larger action space: give a hint, simplify, encourage, challenge, review prerequisites, give an example, ask a reflective question, suggest a break.","A two-timescale learner-state model (fast changing states and slower persistent traits) compared against a single-timescale one."],
 tech:["Python","Stable-Baselines3","PPO","DQN","Custom Gym environment","Vectorised training","Reward design","Policy evaluation"],
 results:"These are simulation experiments, not evidence of effectiveness with real learners. In my setup the two-timescale representation did not give a meaningful reward improvement over the single-timescale one, so I went back to a single timescale and reconsidered the learner-state modelling problem itself. [ADD: any figures or plots you are happy to show]",
 limits:"Learners are simulated, so their dynamics reflect my assumptions. Nothing here has been validated with real learners.",
 future:"Continuous learner-state modelling from several modalities, using uncertainty in state estimates when choosing actions, and evaluating the long-term effects of instructional decisions.",
 links:[{label:"Code on GitHub",url:"https://github.com/Solu-victoria/SS-DLI-Research/"}]
},
{
 slug:"studysolu", cat:"research", title:"StudySolu",
 status:"Research prototype",
 summary:"An adaptive tutoring prototype where a language model observes the learner and a decision component chooses how to teach next.",
 themes:["Personalised AI tutoring","Beyond text-only signals of the learner","Metacognition and cognitive offloading"],
 motivation:"Large language models can read what a learner writes. I wanted to test whether that reading could feed an adaptive policy, instead of leaving the learner to explain how they want to be taught.",
 problem:"Which learner states can actually be inferred from text, and which need other sensory information? How should uncertainty in a state estimate change the next teaching action?",
 contribution:"I designed and built the prototype: the LLM-as-observer component, the decision component, and the web interface. [ADD: anything built with others]",
 method:["An LLM interprets learner interactions and estimates learner states.","A decision component selects instructional actions, using PPO-based and bandit-based approaches under different training and adaptation arrangements."],
 tech:["LLM-based application","PPO","Bandit methods","Web prototype (Vercel)"],
 results:"The LLM showed promise for interpreting textual interactions, but relying on text alone to infer affective and other latent states was not reliable. That raised the questions above and sent me into the educational literature on learner-state modelling. [ADD: evaluation status, e.g. simulation only or a small pilot]",
 limits:"Text-only observation limits what can be known about the learner. [ADD: current evaluation limits]",
 future:"Moving from text-only to multimodal learner-state estimation, and studying how AI-assisted learning changes learners over time.",
 links:[{label:"Try the prototype",url:"https://ss-mvp.vercel.app/"}]
},
{
 slug:"adaptive-edtech-review", cat:"research", title:"Adaptive educational technology: a systematic review and conceptual framework",
 status:"In progress · abstract accepted for ASEE 2027; full paper in progress",
 summary:"A systematic review of how adaptive learning technologies represent learners, adapt instruction and evaluate outcomes.",
 themes:["Learner modelling","Evaluating the effects of adaptive AI","Human–AI interaction in education"],
 motivation:"My technical work kept running into the same question: what counts as a meaningful learner state, and how would we know an adaptive system helped? I wanted firmer educational foundations under the engineering.",
 problem:"Where are the gaps in how educational technologies represent learners, adapt instruction and evaluate learning outcomes?",
 contribution:"I am conducting the review and developing the conceptual framework with my research mentor. Authors: Ofuasia, Olayemi and Udanor. Mentor: Dr. Moses Olayemi.",
 method:["Systematic literature review and research synthesis.","Qualitative analysis (NVivo, Dedoose), reference management (Zotero), framework diagrams (Lucidchart)."],
 tech:["Systematic review","Qualitative analysis","NVivo","Dedoose","Zotero","Lucidchart"],
 results:"Not yet available. The abstract has been accepted for ASEE 2027 and the full paper is in progress.",
 limits:"[ADD once the review protocol and inclusion criteria are final]",
 future:"A conceptual framework for more learner-centred adaptive systems, to guide both design and evaluation.",
 links:[]
},
{
 slug:"mini-makers", cat:"research", title:"Mini Makers: modelling manufacturing through toys",
 status:"Preprint, 2026",
 summary:"Could early play with engineering and manufacturing ideas, through toys, shape girls’ interest in engineering?",
 themes:["Playful learning","Inclusive STEM education","Early childhood experiences"],
 motivation:"Many young people form narrow ideas about who belongs in engineering before they ever meet it. I wanted to look at interventions that reach girls earlier.",
 problem:"Can exposure to engineering and manufacturing concepts through toys, from early childhood to secondary school, positively influence girls’ interest in engineering?",
 contribution:"Co-authored with B. A. Nwoga. [ADD: your specific contribution, e.g. framing, literature, design of the toy concepts]",
 method:["[ADD: summary of the approach as described in the preprint]"],
 tech:["Educational research","Toy and activity design"],
 results:"[ADD: key findings or the stated contribution of the preprint]",
 limits:"[ADD: limitations stated in the preprint]",
 future:"[ADD]",
 links:[{label:"Preprint (DOI)",url:"https://doi.org/10.35542/osf.io/eh2vn_v2"}]
},
{
 slug:"gender-sensitivity-engineering", cat:"research", title:"Gender sensitivity in engineering",
 status:"Conference paper · APWEN Nsukka APCON 2025 (Paper 18)",
 summary:"What secondary school students believe about engineering, and the barriers that may keep girls away from it.",
 themes:["Inclusive STEM education","Understanding barriers before designing interventions"],
 motivation:"Before designing any intervention, I wanted to understand the barriers students describe themselves.",
 problem:"What barriers and perceptions shape secondary school students’ interest in engineering, particularly girls’?",
 contribution:"School-based data collection, including surveying about 100 senior secondary school students in Obukpa. [ADD: your role on the paper]",
 method:["School-based survey of students’ perceptions of engineering. [ADD: instrument and analysis details]"],
 tech:["Survey design","School-based data collection"],
 results:"[ADD: headline findings from the paper]",
 limits:"[ADD]",
 future:"Interventions informed by these barriers, which connects to the Mini Makers work.",
 links:[]
},
{
 slug:"student-database-system", cat:"technical", title:"Departmental student database system",
 status:"Final-year project (grade A) · IECEC 2026 conference paper",
 summary:"A web-based system for student registration and departmental data management, with passwordless sign-in and load testing.",
 themes:["Research engineering","Evaluation with measurements"],
 motivation:"Registration and records in the department needed to be faster and easier to manage.",
 problem:"Build a secure, usable system for registration and departmental data, and measure whether it holds up under load.",
 contribution:"I contributed to development of the system and wrote the methodology section of the conference paper. Supervisor: Dr. Bonaventure O. Ekengwu. Co-authors: Owen, Thompson and Ekengwu. [ADD: the parts you personally built]",
 method:["Email magic-link sign-in with 15-minute expiry, role-based access control, session management.","Real-time form validation, anonymous feedback, staff dashboard, search and filtering, documented REST API.","Load test with 200 concurrent users."],
 tech:["Laravel","MySQL","React","Vue.js","Bootstrap 5","Docker","Laravel Sanctum","Swagger"],
 results:"With 200 concurrent users, the test reported zero failed requests, a mean response time of about 385 ms, and a 95th-percentile response time under 537 ms.",
 limits:"[ADD: scope, e.g. a single department, deployment status]",
 future:"[ADD]",
 links:[]
},
{
 slug:"engineering-notebook", cat:"technical", title:"Engineering notebook",
 status:"Collection of software and engineering work",
 summary:"Backend systems, an identification-card system, signal processing and data analysis, and hardware fundamentals.",
 themes:["Research engineering","Software built around real user needs"],
 motivation:"I like building things around real users and real constraints, and these projects taught me the practical side of that.",
 problem:"Different for each item below.",
 contribution:"Backend development and exercises, as listed. [ADD: more detail and screenshots for any item you want to feature]",
 method:["FothiosMed (medical e-commerce backend): authentication, know-your-customer processes, products, payments, messaging, shipping and administration, with Laravel, MySQL and REST APIs.","Automated identification card system with QR codes. [ADD: details and screenshots]","Restaurant ordering and reservation backend, including administrative management.","Industrial training, Cruz Technologies, Abuja: signal processing in Python (FFT, Butterworth filtering), an Electron.js desktop register app, analytics with Excel, Power BI and SQL Server, and supervised machine learning in Python.","Engineering exposure: PID and PWM motor control, magnetic sensors, digital signal processing, VHDL and Verilog, finite state machines, control systems, microprocessors."],
 tech:["Laravel","MySQL","REST APIs","Electron.js","Python","Power BI","SQL","VHDL","Verilog"],
 results:"[ADD any measurable outcomes you can verify]",
 limits:"Some items are exposure or exercises rather than full projects.",
 future:"[ADD]",
 links:[]
},
{
 slug:"open-source-nest", cat:"impact", title:"Open Source Nest",
 status:"Community initiative · August to December 2025",
 summary:"An initiative to make open-source participation and technology opportunities easier to reach.",
 themes:["Technology accessibility","Community building"],
 motivation:"Open-source communities can feel closed to newcomers. I wanted a way in for students who did not know where to start.",
 problem:"How do you make open-source contribution and technology opportunities accessible to a university community?",
 contribution:"I led the initiative as part of my Millennium Fellowship. [ADD: team and partners]",
 method:["More than eight events, a booth at DevFest Enugu 2025, and a poster associated with MozFest Barcelona."],
 tech:["Community events","Open-source education"],
 results:"Reached more than 300 people through more than eight events, and received a GitHub community-related feature.",
 limits:"[ADD]",
 future:"[ADD]",
 links:[]
},
{
 slug:"common-voice", cat:"impact", title:"Mozilla Common Voice: Igbo community",
 status:"Volunteer · 2025",
 summary:"Community facilitation for speech-data collection in Igbo, a language underrepresented in speech technology.",
 themes:["Inclusive language technology","Participatory data collection","Human speech data"],
 motivation:"Language technologies work best for the languages they were built with. I want them to include more of the world’s languages.",
 problem:"How do you mobilise a community to contribute and validate speech data in an underrepresented language?",
 contribution:"I volunteered as an Igbo Community Facilitator and helped organise community activities. [ADD: specifics]",
 method:["Contribute-a-thon on 11 October 2025."],
 tech:["Community mobilisation","Speech data collection and validation"],
 results:"The 11 October 2025 contribute-a-thon had more than 40 attendees, 1,077 voice recordings and 826 validations.",
 limits:"[ADD]",
 future:"[ADD]",
 links:[]
},
{
 slug:"teaching-and-community", cat:"impact", title:"Teaching, mentoring and community",
 status:"2021 to present",
 summary:"Bootcamps, tutoring and student communities, which is where my interest in how learners differ began.",
 themes:["Teaching and mentoring","Inclusive STEM education"],
 motivation:"Teaching people with different backgrounds showed me how much instruction depends on who is in front of you.",
 problem:"How do you teach, mentor and build communities in ways that welcome people with different starting points?",
 contribution:"Roles, by type of involvement. See below.",
 method:["NSK.AI: co-founder and lead (2021 to 2025), an AI learning and collaboration community.","BlockchainUNN: Web2 bootcamp mentor, instructor and co-organiser for two editions (July 2023 to April 2025), each with more than 100 participants; Assistant Developer Community Lead; organising team for the 2024 and 2025 conferences.","APWEN UNN Coordinator (2025) and WAAW Foundation UNN Assistant Chapter Lead (from June 2025).","Tutoring: three children taught HTML and CSS over about a month, four days a week, two hours a day; volunteer teaching at Greendale; technical instruction at Cruz Technologies.","Events: speaker at DevFest Enugu 2025; host of the Ethereum University Tour UNN and the Polkadot Africa Campus Tour (200+ participants). [ADD: confirm each role]"],
 tech:["Teaching","Mentoring","Event organising"],
 results:"[ADD: verified counts you want to show]",
 limits:"",
 future:"",
 links:[]
}
];

window.PUBS = [
 {status:"Preprint", title:"Mini Makers: Modeling Manufacturing Through Toys to Spark Engineering Interest in Girls from Early Childhood to Secondary School", authors:"Ofuasia, V. S. and Nwoga, B. A.", venue:"Preprint, 2026", url:"https://doi.org/10.35542/osf.io/eh2vn_v2", linkLabel:"DOI"},
 {status:"Conference paper", title:"Design and Implementation of a Departmental Web-Based Student Database System", authors:"Ofuasia, Owen, Thompson and Ekengwu", venue:"International Electronic and Computer Engineering Conference (IECEC), 2026. Paper IECEC 2026_022", url:"", linkLabel:""},
 {status:"Conference paper", title:"Gender Sensitivity in Engineering: Examining Barriers and Perceptions Among Secondary School Students", authors:"[ADD AUTHORS]", venue:"APWEN Nsukka APCON 2025, Paper 18", url:"", linkLabel:""},
 {status:"Accepted abstract", title:"A Systematic Review and Conceptual Framework for Adaptive Educational Technology", authors:"Ofuasia, Olayemi and Udanor", venue:"ASEE 2027. Abstract accepted; full paper in progress", url:"", linkLabel:""},
 {status:"Submission", title:"Modeling Student Learning Behavior for Adaptive Teaching Using Reinforcement Learning", authors:"[ADD AUTHORS]", venue:"Deep Learning Indaba 2025 submission", url:"", linkLabel:""}
];

window.TIMELINE = [
 {start:"2026-10", when:"Oct 2026 to now", cat:"work", title:"Engineering intern (NYSC)", org:"Energy Commission of Nigeria, Abuja", detail:"Energy Utilisation and Management: energy audits, energy consumption surveys, data collection and analysis."},
 {start:"2026-09", when:"Sep 2026 to now", cat:"research", title:"Research mentee", org:"Dr. Moses Olayemi’s research group", detail:"Systematic literature review, adaptive educational technology, qualitative analysis and conceptual framework development."},
 {start:"2026-05", when:"May 2026", cat:"education", title:"BEng awarded", org:"University of Nigeria, Nsukka", detail:"Electronic and Computer Engineering. Studies completed September 2025."},
 {start:"2026-02", when:"Feb 2026 to now", cat:"research", title:"Researcher", org:"High Performance and Intelligence Computing Lab (HiPIC), UNN", detail:"Supervisor: Prof. Collins N. Udanor. Reinforcement learning for adaptive instruction, continuous learner-state modelling and LLM-based state observation."},
 {start:"2026-02b", when:"Feb 2026 to now", cat:"research", title:"Researcher", org:"AEDJAC Lab, UNN", detail:"Supervisor: Prof. Chigbo A. Mgbemene. [ADD: your research contributions]"},
 {start:"2025-10", when:"Oct 2025", cat:"leadership", title:"Mozilla Common Voice contribute-a-thon", org:"Igbo Community Facilitator", detail:"More than 40 attendees, 1,077 recordings and 826 validations."},
 {start:"2025-08", when:"Aug to Dec 2025", cat:"leadership", title:"Open Source Nest", org:"Initiative lead", detail:"More than 300 people reached across more than eight events; DevFest Enugu 2025 booth; MozFest Barcelona poster."},
 {start:"2025-06", when:"Jun 2025 to now", cat:"leadership", title:"Assistant Chapter Lead", org:"WAAW Foundation, UNN", detail:"Initiatives supporting women and girls in STEM."},
 {start:"2025-05", when:"2025", cat:"awards", title:"Millennium Fellow, Class of 2025", org:"Millennium Campus Network and UN Academic Impact", detail:"Also served as Millennium Fellowship Campus Director."},
 {start:"2025-04", when:"2025", cat:"leadership", title:"Coordinator", org:"APWEN UNN", detail:"Encouraging women’s participation in engineering and investigating barriers to it."},
 {start:"2024-09", when:"Sep 2024 to Jan 2025", cat:"work", title:"Industrial training intern", org:"Cruz Technologies, Abuja", detail:"Data analytics, Python, machine learning, SQL, signal processing and desktop applications."},
 {start:"2023-07", when:"Jul 2023 to Apr 2025", cat:"teaching", title:"Web2 Bootcamp mentor, instructor and co-organiser", org:"BlockchainUNN", detail:"Two editions, each with more than 100 participants. Also Assistant Developer Community Lead (2024 to 2025)."},
 {start:"2022-07", when:"Jul 2022 to Aug 2024", cat:"work", title:"Backend developer", org:"Silfrica", detail:"[ADD: what you built]"},
 {start:"2022-08", when:"Aug 2022 to May 2023", cat:"work", title:"Backend developer", org:"OnePower Integrated Solutions", detail:"[ADD: what you built]"},
 {start:"2021-03", when:"Mar 2021 to now", cat:"work", title:"Independent backend developer", org:"Freelance", detail:"REST APIs, web applications, database systems and practical software solutions."},
 {start:"2021-01", when:"2021 to 2025", cat:"leadership", title:"Co-founder and lead", org:"NSK.AI", detail:"An AI learning and collaboration community in the university."}
];
window.TL_CATS = {all:"All", research:"Research", work:"Work", teaching:"Teaching", leadership:"Leadership", education:"Education", awards:"Awards"};
