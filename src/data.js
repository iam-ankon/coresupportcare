// Shared content and image references used across pages.
// Real licensed photography, stored locally in /public/photos.

export const REAL_PHOTOS = {
  seniorWalk: "/photos/senior-walk.jpg",
  gardenMentor: "/photos/garden-mentor.jpg",
  cafeFriends: "/photos/cafe-friends.jpg",
  siblingsLaugh: "/photos/siblings-laugh.jpg",
  wheelchairCarer: "/photos/wheelchair-carer.jpg",
  playgroundBoy: "/photos/playground-boy.jpg",
  grandmotherGranddaughter: "/photos/grandmother-granddaughter.jpg",
  careersHandshake: "/photos/careers-team-handshake.jpg",
  homecareKitchen: "/photos/homecare-kitchen-prep.jpg",
  aboutTeamMeeting: "/photos/about-ndis-team-meeting.jpg",
  silHoistBedroom: "/photos/sil-hoist-bedroom.jpg",
  communityFriendsHug: "/photos/community-friends-hug.jpg",
  communityAccessHallway: "/photos/community-access-hallway.jpg",
  respiteGardenRoom: "/photos/respite-garden-room.jpg",
  dayProgramPainting: "/photos/day-program-painting.jpg",
  silLivingSupport: "/photos/sil-living-support.jpg",
};

// ponytail: placeholder.jpg stands in everywhere a real photo isn't available yet —
// swap each one for a real shot as it comes in, then drop the placeholder.
const PLACEHOLDER = "/photos/placeholder.svg";

export const IMG = {
  hero1: REAL_PHOTOS.playgroundBoy,
  hero2: REAL_PHOTOS.wheelchairCarer,
  hero3: REAL_PHOTOS.seniorWalk,
  sil: REAL_PHOTOS.silHoistBedroom,
  respite: REAL_PHOTOS.respiteGardenRoom,
  dayprograms: REAL_PHOTOS.gardenMentor,
  home: REAL_PHOTOS.homecareKitchen,
  coordination: REAL_PHOTOS.aboutTeamMeeting,
  social: REAL_PHOTOS.cafeFriends,
  blockDay: REAL_PHOTOS.dayProgramPainting,
  blockSil: REAL_PHOTOS.silHoistBedroom,
  blockRespite: REAL_PHOTOS.respiteGardenRoom,
  blockCoord: REAL_PHOTOS.aboutTeamMeeting,
  g1: REAL_PHOTOS.communityFriendsHug,
  g2: REAL_PHOTOS.dayProgramPainting,
  g3: REAL_PHOTOS.siblingsLaugh,
  g4: REAL_PHOTOS.communityAccessHallway,
  about: REAL_PHOTOS.aboutTeamMeeting,
  aboutStory: REAL_PHOTOS.communityFriendsHug,
  ourWork: REAL_PHOTOS.communityAccessHallway,
  ourTeam: REAL_PHOTOS.careersHandshake,
  ourMission: REAL_PHOTOS.silLivingSupport,
  silRoom: REAL_PHOTOS.silHoistBedroom,
  silLiving: REAL_PHOTOS.silLivingSupport,
  respiteBeach: REAL_PHOTOS.grandmotherGranddaughter,
  respiteWalk: REAL_PHOTOS.respiteGardenRoom,
  fishing: PLACEHOLDER,
  sailing: PLACEHOLDER,
  careers: REAL_PHOTOS.careersHandshake,
};

export const HERO_SLIDES = [
  { video: "/videos/day-programs-playground.mp4", poster: "/photos/video-playground-poster.jpg", eyebrow: "Sydney's Favourite Day Programs" },
  { video: "/videos/day-programs-art.mp4", poster: "/photos/video-art-poster.jpg", eyebrow: "Person-Centred NDIS Support" },
];

export const SERVICES = [
  { slug: "group-home-sil", img: IMG.sil, title: "Fabulous Group Homes (SIL)", desc: "Experience the Core Lifestyle with 24/7 tailored supports." },
  { slug: "respite", img: IMG.respite, title: "Respite (STA)", desc: "A safe, fun home for your loved one, so everyone can relax and recharge." },
  { slug: "day-programs", img: IMG.dayprograms, title: "Day Programs", desc: "Check out our low-cost activities, where everyone has fun. A leading Sydney day program provider." },
  { slug: "other-services", img: IMG.home, title: "Supports at Home", desc: "Domestic assistance and daily living support delivered right where you live." },
  { slug: "other-services", img: IMG.coordination, title: "Support Coordination", desc: "A dedicated coordinator to help you get the most from your NDIS plan." },
  { slug: "other-services", img: IMG.social, title: "Core Social Club", desc: "The weekend social club everyone wants to join — outings, sport and new friends." },
];

export const BLOCKS = [
  { key: "day", title: "Day Programs", color: "#7AC142", img: IMG.blockDay, to: "/day-programs" },
  { key: "sil", title: "SIL", color: "#E91E8C", img: IMG.blockSil, to: "/group-home-sil" },
  { key: "respite", title: "Respite", color: "#2E9FE0", img: IMG.blockRespite, to: "/respite" },
  { key: "coord", title: "Support Coordination", color: "#F7941D", img: IMG.blockCoord, to: "/other-services" },
];

export const GALLERY = [IMG.g1, IMG.g2, IMG.g3, IMG.g4];

export const TESTIMONIALS = [
  {
    quote: "The Day Program is very successful, offering my daughter a happy, friendly and safe place to meet new friends and be out in the community. The staff are welcoming and communication with our family is a blessing.",
    name: "Maria",
    role: "Parent of a participant",
  },
  {
    quote: "I moved into my own place through SIL support from Core. Nine months on, I'm cooking my own meals and catching the bus by myself.",
    name: "Daniel",
    role: "NDIS participant",
  },
  {
    quote: "As a support coordinator I recommend Core because they actually communicate. No chasing invoices, no chasing updates.",
    name: "Priya",
    role: "Support Coordinator",
  },
];

// Day Program hub locations. Each has a slug used for its own page (/day-programs/:slug).
export const NSW_SUBURBS = [
  { slug: "bankstown", name: "Bankstown", region: "Canterbury-Bankstown", postcode: "2200" },
  { slug: "liverpool", name: "Liverpool", region: "Liverpool", postcode: "2170" },
  { slug: "cabramatta", name: "Cabramatta", region: "Fairfield", postcode: "2166" },
  { slug: "merrylands", name: "Merrylands", region: "Cumberland", postcode: "2160" },
  { slug: "auburn", name: "Auburn", region: "Cumberland", postcode: "2144" },
  { slug: "guildford", name: "Guildford", region: "Cumberland", postcode: "2161" },
  { slug: "blacktown", name: "Blacktown", region: "Blacktown", postcode: "2148" },
  { slug: "granville", name: "Granville", region: "Cumberland", postcode: "2142" },
  { slug: "villawood", name: "Villawood", region: "Fairfield", postcode: "2163" },
  { slug: "fairfield", name: "Fairfield", region: "Fairfield", postcode: "2165" },
];

export const MILESTONES = [
  { label: "Combined Experience", title: "Decades of disability sector expertise", desc: "Brought together seasoned leaders and support professionals with decades of combined experience delivering reliable, person-centred NDIS care." },
  { label: "Strong Core", title: "Building our core on honesty and quality", desc: "Established rigorous compliance, safety standards, and genuine communication so every support operates from a rock-solid foundation." },
  { label: "Growing Reach", title: "Scaling thoughtful support across Greater Sydney", desc: "Expanding our footprint across Locations with structured Our Services designed for consistency, reliability, and long-term impact." },
  { label: "Trusted Partnerships", title: "Developing partnerships with families, participants and businesses", desc: "Working hand in hand with participants, families, support coordinators, and local organisations to create seamless, wrap-around care." },
  { label: "Moving Forward", title: "Strengthening our core as we grow bigger", desc: "Continuing to invest in experienced staff, trusted community partners, and dependable systems as we expand across the region." },
];

export const WHY_CORE = [
  { title: "Decades of Combined Experience", desc: "Our team brings decades of combined experience, offering unparalleled expertise and knowledge in disability support." },
  { title: "Super Experienced Team", desc: "Our team consists of experienced, passionate and reliable professionals dedicated to providing exceptional support with a smile." },
  { title: "Fabulous, Reliable Staff", desc: "Our staff are committed to delivering outstanding service, ensuring every participant feels valued and supported." },
  { title: "Holistic and Personalised Approach", desc: "We focus on the overall well-being of our participants, offering personalised services that cater to individual needs." },
  { title: "Savvy and Innovative", desc: "Core Support Care is not your typical NDIS provider. We're savvy, innovative, and proud of the work we do." },
];

export const SIL_FEATURE_TABS = [
  {
    key: "rooms",
    label: "Rooms",
    img: IMG.silRoom,
    title: "It's Your Room",
    desc: "Every participant's room is set up around what matters to them — comfort, privacy and a space that genuinely feels like home.",
    features: ["Private, lockable bedroom", "Personalised decor welcome", "Adjustable beds available", "Ceiling hoists on request"],
  },
  {
    key: "lounge",
    label: "Lounge",
    img: IMG.silLiving,
    title: "Spacious Living Rooms",
    desc: "Shared spaces designed for connection — comfortable, accessible and easy to relax in with housemates and visitors.",
    features: ["Smart TV and streaming", "Accessible, wide walkways", "Quiet corners for downtime", "Room for visitors to stay"],
  },
  {
    key: "kitchen",
    label: "Kitchen",
    img: IMG.home,
    title: "A Kitchen You Can Use",
    desc: "Height-adjustable benches and accessible appliances mean you can cook, or learn to, at your own pace.",
    features: ["Height-adjustable benchtops", "Accessible appliances", "Support to build cooking skills", "Dietary needs catered for"],
  },
  {
    key: "food",
    label: "Food",
    img: IMG.social,
    title: "Meals Your Way",
    desc: "From meal planning to grocery runs, support workers help you eat well without losing choice over what's on your plate.",
    features: ["Weekly meal planning", "Grocery shopping support", "Cultural and dietary preferences", "Cooking skills program"],
  },
  {
    key: "transport",
    label: "Transport",
    img: IMG.hero2,
    title: "Accessible Transport, On Your Terms",
    desc: "Whether you prefer our accessible vehicles or want to build your own travel skills, we support you every step of the way.",
    features: ["Wheelchair-accessible vehicles", "NDIS transport allowance accepted", "Travel training available", "Trips to appointments and outings"],
  },
  {
    key: "laundry",
    label: "Laundry",
    img: IMG.home,
    title: "Laundry Made Easy",
    desc: "Accessible laundry facilities and as much or as little support as you need to keep on top of it.",
    features: ["Front-loading accessible machines", "Rostered support available", "Skill-building encouraged", "Linen service on request"],
  },
  {
    key: "outdoor",
    label: "Outdoor",
    img: IMG.respiteBeach,
    title: "Room to Breathe Outside",
    desc: "Every home has an outdoor space to unwind, garden or just get some fresh air with housemates.",
    features: ["Accessible outdoor areas", "Undercover alfresco seating", "Garden beds at some homes", "Pet-friendly by arrangement"],
  },
  {
    key: "hobbies",
    label: "Hobbies",
    img: IMG.g2,
    title: "Time for What You Love",
    desc: "Support workers help you keep doing the hobbies you love, or discover new ones close to home.",
    features: ["1:1 hobby time built into your plan", "Local clubs and classes", "Art, music and craft supplies", "Community group outings"],
  },
  {
    key: "support",
    label: "Active Support",
    img: IMG.coordination,
    title: "24/7 Active Support",
    desc: "Our team uses an Active Support model — helping you do things with you, not for you, so you build skills every day.",
    features: ["24/7 on-site support team", "Active Support trained staff", "Individual support plans", "Regular family check-ins"],
  },
];

export const ACTIVITIES = [
  {
    title: "Fishing Club",
    img: IMG.fishing,
    desc: "Whatever the weather, the health benefits of fishing are so much more than you'd think.",
    outcomes: ["Promotes outdoor time and relaxation", "Learn a new skill", "Combat stress and anxiety", "Improve concentration and patience", "Build strong bonds with friends", "Program cost — low-cost"],
  },
  {
    title: "Sailability",
    img: IMG.sailing,
    desc: "Specially designed boats that are safe and easy to handle, so everyone can enjoy the adventure of sailing.",
    outcomes: ["Inclusive sailing experience", "Skill development", "Build confidence", "Social interaction", "Therapeutic benefits", "Program cost — low-cost"],
  },
];

export const RESPITE_BENEFITS = [
  { title: "Improving Relationships", desc: "Time away from caregiving duties can reduce stress and improve family dynamics, leading to stronger, more positive relationships." },
  { title: "Rest and Recharge", desc: "Families and carers can take a break from daily responsibilities, allowing them to rest and recharge." },
  { title: "Peace of Mind", desc: "Knowing your loved one is in a safe, supportive environment provides real peace of mind." },
  { title: "Preventing Burnout", desc: "Continuous caregiving without breaks can lead to physical and emotional exhaustion — regular respite helps prevent it." },
  { title: "Personal Growth", desc: "Breaks provide opportunities for personal growth and self-care, so carers can pursue hobbies and interests too." },
];

export const OTHER_SERVICES = [
  { slug: "support-coordination", title: "Support Coordination", img: IMG.coordination, desc: "Navigating the NDIS can be challenging, but with Core's Support Coordination, you're never alone. We help you understand your plan, connect with providers and get the most from your funding." },
  { slug: "homecare", title: "Homecare", img: IMG.home, desc: "Domestic assistance, personal care and daily living support delivered right where you live, on a schedule built around you." },
  { slug: "community-access", title: "Community Access", img: IMG.hero2, desc: "One-on-one or small group support to get out, build friendships and take part in the things you enjoy." },
  { slug: "core-social-club", title: "Core Social Club", img: IMG.social, desc: "The weekend social club everyone wants to join — outings, sport, day trips and new friends, every week." },
];

export const OPEN_ROLES = [
  { title: "Support Worker — Community Access", type: "Casual" },
  { title: "Support Worker — SIL, Overnight", type: "Part-time" },
  { title: "Occupational Therapist", type: "Full-time" },
  { title: "Support Coordinator", type: "Full-time" },
  { title: "Day Program Facilitator", type: "Full-time" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Reach out", desc: "Call, email or submit an enquiry. Tell us a little about your situation and what support looks like for you." },
  { step: "02", title: "Free plan chat", desc: "We'll walk through your NDIS plan together, at no cost, and map your funding to the right supports." },
  { step: "03", title: "Meet your match", desc: "We match you with support workers and homes that genuinely suit your personality, culture and goals." },
  { step: "04", title: "Start living your best life", desc: "Support kicks off on your schedule, with a dedicated coordinator checking in every step of the way." },
];

export const FAQS = [
  { q: "How do I know if I'm eligible for the NDIS?", a: "You're generally eligible if you're under 65, live in Australia, and have a permanent and significant disability that affects your ability to take part in everyday activities. Our team can help you check your eligibility and start an access request, free of charge." },
  { q: "What's the difference between SIL and Respite (STA)?", a: "Supported Independent Living (SIL) is ongoing, 24/7 support in a home you live in permanently. Respite, or Short Term Accommodation (STA), is a short stay — a few days to a couple of weeks — that gives participants a change of scenery and gives carers a break." },
  { q: "Do I need a Support Coordinator to work with Core?", a: "No — you can self-manage, plan-manage or work with any Support Coordinator and still access Core's services. If you don't have one yet, we can also provide Support Coordination as part of your plan." },
  { q: "How much do Day Programs cost?", a: "Most of our Day Program activities are low-cost and covered under Core Supports or Capacity Building funding. Where an external contractor or venue is involved (like an entry fee), a small additional fee may apply — we'll always tell you upfront." },
  { q: "Can I choose my own support worker?", a: "Yes. We match you with a small, consistent team based on your interests, communication style and cultural needs, and you can request a change at any time if it's not the right fit." },
  { q: "What areas do you service?", a: "We provide Day Programs, SIL, Respite and in-home support across Greater Sydney, including Bankstown, Liverpool, Cabramatta, Merrylands, Auburn, Guildford, Blacktown, Granville, Villawood and Fairfield." },
];

export const RESOURCES = [
  { tag: "Choosing a provider", title: "How to choose the right SIL provider for you", desc: "Six questions to ask before you sign on with a Supported Independent Living provider — from staff ratios to how they handle changes.", img: IMG.silLiving },
  { tag: "NDIS plans", title: "NDIS plan management, explained simply", desc: "Self-managed, plan-managed or agency-managed — what each option actually means for your day-to-day funding and paperwork.", img: IMG.coordination },
  { tag: "Getting started", title: "Getting the most out of your NDIS plan review", desc: "How to prepare for your plan review so your funding actually reflects the support you need this year.", img: IMG.social },
];

// Specialised Services — the categories listed in the "Our Services" nav dropdown.
// Each gets its own page at /our-services/:slug (see src/pages/ServiceDetail.jsx).
export const SPECIALISED_SERVICES = [
  {
    slug: "accommodation-tenancy",
    img: REAL_PHOTOS.respiteGardenRoom,
    navLabel: "Accommodation & Tenancy",
    title: "Tenancy & Accommodation",
    intro: "At Core Support Care, we believe everyone deserves a safe, comfortable and supportive place to call home.",
    intro2: "We assist people with disabilities to explore suitable housing options, maintain their tenancies and access the support they need to live as independently as possible. Our team works alongside participants, families, support coordinators and other service providers to help create a stable living environment that reflects each person's needs, choices and goals.",
    intro3: "Finding and maintaining suitable accommodation can be challenging. We aim to make the process easier by helping participants:",
    includesHeading: "Tenancy & Housing Support",
    items: [
      "Explore suitable accommodation options",
      "Understand tenancy responsibilities and agreements",
      "Access assistance with housing applications and relevant documentation",
      "Develop skills to maintain their home and tenancy",
      "Connect with appropriate housing services and support providers",
      "Build confidence in managing everyday responsibilities",
    ],
    extraSections: [
      { title: "Our Approach", text: "At Core Support Care, every person has different needs, preferences and goals. We take a person-centred approach, ensuring participants have choice and control over their living arrangements and the support they receive. Our focus is on creating a safe, respectful and welcoming environment where everyone feels valued, supported and empowered." },
    ],
  },
  {
    slug: "assist-daily-tasks-shared-living",
    img: REAL_PHOTOS.silHoistBedroom,
    navLabel: "Assist – Daily Tasks/Shared Living",
    title: "Building Everyday Skills & Independence",
    intro: "We provide personalised support to help participants build confidence, develop practical life skills and enjoy greater independence in their everyday lives.",
    items: [
      "Personal care and daily hygiene",
      "Meal planning and cooking",
      "Shopping and everyday errands",
      "Household cleaning and organisation",
      "Budgeting and money management skills",
      "Communication and social skills",
      "Building confidence and decision-making",
      "Developing daily routines",
      "Community participation and social activities",
      "Working towards personal goals",
    ],
    extraSections: [
      { title: "Your Goals. Your Choices. Your Independence.", text: "At Core Support Care, we support you to build skills at your own pace, make choices and work towards achieving your personal goals." },
    ],
  },
  {
    slug: "assist-life-stage-transition",
    img: REAL_PHOTOS.dayProgramPainting,
    navLabel: "Assist – Life Stage & Transition",
    title: "Supporting You Through Life's Changes with Confidence",
    intro: "Major life changes can bring new opportunities, but they can also create uncertainty and challenges. At Core Support Care, we provide personalised support to help NDIS participants navigate important life transitions while maintaining independence, confidence and control over their future.",
    intro2: "Our dedicated team works closely with you to understand your goals, strengths and aspirations, creating practical strategies that make transitions smoother and less overwhelming. Whether you're moving into independent living, pursuing education, starting employment or building stronger community connections, we're here to support every step of the journey.",
    includesHeading: "How Core Support Care Can Help",
    items: [
      "Moving from school into further education, training or employment",
      "Transitioning into more independent living arrangements",
      "Developing the skills needed to manage everyday responsibilities",
      "Planning and preparing for significant life changes",
      "Strengthening confidence, decision-making and self-advocacy skills",
      "Building meaningful social relationships and community networks",
      "Connecting with appropriate services, supports and community resources",
      "Setting personal goals and creating pathways to achieve them",
      "Improving independence and participation in daily life",
      "Coordinating support during periods of change and adjustment",
    ],
    extraSections: [
      { title: "Individualised Support", text: "Every participant's journey is unique. We tailor our support to your goals, preferences and circumstances." },
      { title: "Building Independence", text: "Our focus is on developing practical skills that empower you to make informed decisions and live more independently." },
      { title: "Community Connection", text: "We encourage active participation in the community, helping participants build confidence, friendships and meaningful experiences." },
      { title: "Ongoing Guidance", text: "Life transitions don't happen overnight. Our team provides continuous support to help you adapt and succeed at every stage." },
      { title: "Our Commitment", text: "At Core Support Care, we believe that every person deserves the opportunity to grow, achieve their goals and embrace life's changes with confidence. Through compassionate support and practical guidance, we help participants build the skills, resilience and independence needed for a fulfilling future." },
      { title: "Take the Next Step", text: "Ready to explore how Assist Life Stage Transitions can support your goals? Contact Core Support Care today to learn more about our personalised transition support services and how we can help you achieve greater independence and confidence." },
    ],
  },
  {
    slug: "assist-personal-activities",
    img: REAL_PHOTOS.respiteGardenRoom,
    navLabel: "Assist – Personal Activities",
    title: "Assist Personal Activities",
    intro: "At Core Support Care, we understand that maintaining daily routines is essential for living independently and confidently. Our caring and experienced support team provides personalised assistance with everyday personal activities while respecting your privacy, dignity and individual choices.",
    intro2: "We work closely with participants to deliver support that promotes independence, wellbeing and a better quality of life.",
    includesHeading: "We Can Assist In:",
    items: [
      "Personal hygiene, showering and bathing",
      "Dressing, grooming and personal presentation",
      "Assistance with eating and drinking",
      "Medication reminders and support",
      "Mobility and transfer assistance",
      "Continence and personal care support",
      "Morning and evening routines",
      "Assistance with daily health and wellbeing activities",
      "Developing personal care and life skills",
      "Encouraging independence and confidence in everyday tasks",
    ],
  },
  {
    slug: "assist-travel-transport",
    img: REAL_PHOTOS.communityAccessHallway,
    navLabel: "Assist – Travel/Transport",
    title: "Assist Travel & Transport",
    intro: "At Core Support Care, we understand that reliable transport is essential for maintaining independence, staying connected with the community and achieving personal goals. Our Travel & Transport supports help participants access everyday activities, appointments and social opportunities safely and confidently.",
    intro2: "We provide personalised transport assistance that enables participants to remain active, engaged and connected to the people and places that matter most.",
    includesHeading: "Services That We Provide Include:",
    items: [
      "Assistance using public transport, including buses, trains, trams and taxis",
      "Support with travel planning, route navigation and transport arrangements",
      "Assistance attending medical and allied health appointments",
      "Transport to community activities and social events",
      "Support travelling to school, training, education or employment",
      "Transport for shopping and everyday errands",
      "Assistance visiting family and friends",
      "Building confidence and skills to travel independently",
    ],
  },
  {
    slug: "assist-development-life-skills",
    img: REAL_PHOTOS.dayProgramPainting,
    title: "Assist Development – Life Skills",
    intro: "We help participants build the practical and social skills that grow independence, confidence and community participation.",
    items: [
      "Self-care: hygiene and grooming",
      "Shopping and cooking",
      "Household cleaning",
      "Organisational skills",
      "Budgeting",
      "Communication and social skills",
      "Interpersonal skills",
      "Problem solving",
      "Mobility training",
      "Goal setting",
      "Managing medication",
    ],
  },
  {
    slug: "group-centre-based-activities",
    img: REAL_PHOTOS.aboutTeamMeeting,
    title: "Group & Centre Based Activities",
    intro: "Structured group activities at our centres build social connection, routine and new skills in a supportive setting.",
    items: [
      "Weekly centre-based group programs",
      "Life skills workshops in a group setting",
      "Social and recreational group activities",
      "Small, consistent group sizes",
      "Qualified support staff on-site",
    ],
  },
  {
    slug: "innovative-community-activities",
    title: "Innovative Community Activities",
    intro: "Creative, low-cost community outings and programs that get participants out, active and connected — from fishing to sailing and beyond.",
    items: [
      "Community outings and excursions",
      "Sport, fitness and recreation programs",
      "Arts, music and creative programs",
      "New and seasonal activity programs",
      "Opportunities to build friendships and community ties",
    ],
  },
];
