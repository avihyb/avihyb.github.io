import { Project, PersonalProject } from './project.model';

export const PROJECTS: Project[] = [
    {
        title: 'Meshtastic Range Study',
        kind: 'Final project, Radio Programming',
        description: 'How Meshtastic LoRa radios route messages, tested in a controlled range experiment.',
        image: 'images/coursework/lora.svg',
        url: 'https://github.com/avihyb/meshstatic-project',
        languages: ['Research']
    },
    {
        title: 'Spanning Tree Server',
        kind: 'Final project, Operating Systems',
        description: 'Minimum spanning tree algorithms served over a socket, built on thread pool and pipeline patterns.',
        image: 'images/coursework/spanning-tree.svg',
        url: 'https://github.com/avihyb/OS_Final_Project',
        languages: ['C++']
    },
    {
        title: 'Stream Multiplexing over UDP',
        kind: 'Final project, Networks',
        description: 'Many QUIC-style streams sharing a single UDP connection.',
        image: 'images/coursework/streams.svg',
        url: 'https://github.com/avihyb/final-project-network',
        languages: ['Python']
    },
    {
        title: 'Subspace Clustering',
        kind: 'Seminar',
        description: 'Finding groups in high-dimensional data, with a PCA demonstration.',
        image: 'images/coursework/clusters.svg',
        url: 'https://www.linkedin.com/posts/avihyb_subspace-clustering-of-high-dimensional-data-activity-7286773604476706817-drVh?utm_source=share&utm_medium=member_desktop&rcm=ACoAADFRtMUBDLQSWGE8lekGoSxijuVHfGko5mk',
        languages: ['Python', 'Research']
    },
    {
        title: 'Viking Chess',
        kind: 'Game',
        description: 'Hnefatafl for two players on an 11x11 board. Capture the king, or get him to a corner.',
        image: 'images/coursework/viking.svg',
        url: 'https://github.com/avihyb/VikingChess',
        languages: ['Java', 'JavaFX']
    },
    {
        title: 'Geometric Shapes',
        kind: 'Simulator',
        description: 'Draw shapes with the mouse, then move, rotate, scale and sort them.',
        image: 'images/coursework/shapes.svg',
        url: 'https://github.com/avihyb/GeoShapes-Java-Project',
        languages: ['Java']
    },
    {
        title: 'Trees',
        kind: 'Simulator',
        description: 'Tree data structures with custom iterators and a graphical view.',
        image: 'images/coursework/trees.svg',
        url: 'https://github.com/avihyb/CPP-EX4',
        languages: ['C++']
    },
    {
        title: 'This Website',
        kind: 'Portfolio',
        description: 'An Angular app with a hand-built design system, deployed to GitHub Pages.',
        image: 'images/coursework/website.svg',
        url: 'https://github.com/avihyb/avihyb.github.io',
        languages: ['Angular', 'TypeScript']
    }
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
    {
        id: 'bamitz',
        title: 'Bamitz',
        tagline: 'Book the right hair and beauty pro, anywhere.',
        logo: 'images/bambi.svg',
        art: 'bambi',
        links: [
            { label: 'bamitz.com', url: 'https://bamitz.com', text: 'Company site' },
            { label: 'app.bamitz.com', url: 'https://app.bamitz.com', text: 'Open the web app' }
        ],
        socials: [
            { label: 'Instagram', url: 'https://www.instagram.com/studiobambi', icon: 'fab fa-instagram' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/company/bambi-studio/', icon: 'fab fa-linkedin-in' },
            { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61581589817963', icon: 'fab fa-facebook-f' }
        ],
        chapters: [
            {
                id: 'idea',
                heading: 'The idea',
                lead: 'Hair and beauty are loyal, appointment-driven trades that still run on DMs and paper books. Bamitz gives them one marketplace.',
                body: [
                    'Clients, pros and shop owners all use the same app. It launched with barbers in Israel, and the other beauty categories open next, one at a time.'
                ],
                items: [
                    { title: 'Clients', text: 'Discover pros nearby and book a slot that fits.' },
                    { title: 'Pros', text: 'Manage availability and keep a full calendar.' },
                    { title: 'Owners', text: 'Run a storefront with the whole team inside.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'Clients, pros and owners share one codebase and one type of account.',
                body: [
                    'Many shops share one system. Access rules are enforced at the data layer, so a shop\'s records stay separate whichever client sends the request.',
                    'A booking can only move between defined states, and repeating an event has no extra effect, so retried or duplicated requests are safe. Roles are permissions on one account, so there is a single app to release for iOS, Android and web.'
                ],
                facts: [
                    { label: 'Stack', text: 'Flutter, Supabase, PostgreSQL' },
                    { label: 'Platforms', text: 'iOS, Android, web' },
                    { label: 'App', text: 'Riverpod, GoRouter, Firebase Cloud Messaging, Sentry' },
                    { label: 'Website', text: 'React, TypeScript, Vite, Tailwind CSS, Motion, Spline' },
                    { label: 'Cloud and CI/CD', text: 'Firebase Hosting, GitHub Actions' },
                    { label: 'Status', text: 'Live for barbers in Israel, beauty opening next' },
                    { label: 'Stage', text: 'Pre-seed, built by one founder' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'Clients can already book. The next releases add payments and more beauty categories.',
                body: [],
                items: [
                    { title: 'Beauty categories', text: 'The Beauty tab opens one category at a time, beside barbers.' },
                    { title: 'In-app payments', text: 'Paid through the platform, confirmed only against a verified payment.' },
                    { title: 'Pro plans', text: 'Paid tiers with extra features for a pro\'s page.' },
                    { title: 'Dynamic pricing', text: 'Slot prices that change with demand and date.' }
                ]
            }
        ]
    },
    {
        id: 'filmingitall',
        title: 'Filming It All',
        tagline: 'For everything you filmed and never watched.',
        logo: 'images/filmingitall.png',
        art: 'filming',
        links: [{ label: 'filmingitall.com', url: 'https://www.filmingitall.com' }],
        socials: [
            { label: 'Instagram', url: 'https://instagram.com/imfilmingitall', icon: 'fab fa-instagram' },
            { label: 'YouTube', url: 'https://youtube.com/@filmingitall', icon: 'fab fa-youtube' },
            { label: 'TikTok', url: 'https://vt.tiktok.com/ZSC6ugxPs', icon: 'fab fa-tiktok' }
        ],
        chapters: [
            {
                id: 'idea',
                heading: 'The idea',
                lead: 'Filming It All turns a folder of trip footage into a short reel you would actually watch.',
                body: [
                    'Most footage is filmed once and never opened again. Give it a trip and it sorts the clips into days and events. Pick an event, and it proposes a short vertical reel with a reason for every shot. Nothing is cut until you approve the plan.',
                    'Every shot is one you filmed.'
                ],
                items: [
                    { title: 'The trip', text: 'Days and events on a timeline, and on a map when clips carry a place.' },
                    { title: 'The plan', text: 'Which shots, in what order, and why. Approve it, or ask again with a note.' },
                    { title: 'The reel', text: 'Vertical, 8 to 60 seconds, cut to music.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'A type-safe TypeScript monorepo: a React app, a REST API and an asynchronous worker, with a multi-model AI pipeline between them.',
                body: [
                    'The browser decodes the video itself with WebCodecs, so the originals stay on your computer. Only small frames and the chosen seconds are uploaded.',
                    'Claude Haiku describes each moment with computer vision. Claude Opus plans the edit and returns it as structured output. Code then validates the plan: every shot must be a real moment from that event, and the lengths must fit the music. A plan that breaks a rule goes back to the model to correct itself.',
                    'FFmpeg renders the approved shots from a BullMQ job queue on Redis, and progress streams back to the page in real time over server-sent events. Each AI request is priced before it is sent, and refused if it would pass the budget.'
                ],
                facts: [
                    { label: 'Stack', text: 'React 19, TypeScript, Node.js, Express 5, PostgreSQL, Redis' },
                    { label: 'Frontend', text: 'Vite, TanStack Query, React Router, React Hook Form, Zod, Leaflet' },
                    { label: 'Backend', text: 'REST API, BullMQ job queue, server-sent events, Kysely, Pino' },
                    { label: 'AI', text: 'Claude API, multi-model pipeline, computer vision, prompt engineering, structured outputs, cost guardrails' },
                    { label: 'Video', text: 'WebCodecs, Mediabunny, File System Access API, IndexedDB, FFmpeg' },
                    { label: 'Cloud and CI/CD', text: 'AWS (Lightsail, S3), Docker Compose, Caddy, GitHub Actions, GitHub Container Registry' },
                    { label: 'Testing', text: 'Vitest, Testing Library, Supertest, Playwright end-to-end, axe accessibility checks' },
                    { label: 'Security', text: 'Argon2id, CSRF protection, Content Security Policy, rate limiting, revocable sessions' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'Longer reels first, then search across everything you ever filmed.',
                body: [],
                items: [
                    { title: 'A whole trip or a whole day', text: 'Today a reel covers one event.' },
                    { title: 'Search by what happened', text: 'Find a shot by describing it.' },
                    { title: 'Names that mean something', text: 'Files renamed by what is in them.' }
                ]
            }
        ]
    },
    {
        id: 'climate-support',
        title: 'Climate Support',
        tagline: 'Lab-tested produce, with the result on the package.',
        logo: 'images/climate-support.svg',
        art: 'climate',
        links: [
            { label: 'climate-support.org', url: 'https://climate-support.org', text: 'Company site' },
            { label: 'app.climate-support.org', url: 'https://app.climate-support.org', text: 'Open the partner platform' }
        ],
        socials: [
            { label: 'Instagram', url: 'https://www.instagram.com/climate.support/', icon: 'fab fa-instagram' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/company/climate-support/', icon: 'fab fa-linkedin-in' }
        ],
        chapters: [
            {
                id: 'idea',
                heading: 'The idea',
                lead: 'Climate Support measures how nutritious a harvest is, so farmers can charge more for better produce and shoppers can check what they are buying.',
                body: [
                    'A harvest is sampled, a lab measures its nutrient density, and the result is sealed to a QR code on the package.',
                    'There are two products, both live. The landing site explains the system to each kind of visitor, and the partner platform is where farms, labs, packagers and retailers do their part of the work.'
                ],
                items: [
                    { title: 'Farmers', text: 'Earn a premium without organic certification.' },
                    { title: 'Shops', text: 'Source produce they can vouch for.' },
                    { title: 'Shoppers', text: 'Scan the package and see the lab result.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'Farms, labs, packagers and retailers work on the same batch record, each with their own permissions.',
                body: [
                    'A batch moves through four states: harvested, graded, sealed, on shelf. Each transition belongs to exactly one role, and each role can read only the records at its own step.',
                    'Scanning the QR code on a package fetches the stored record at that moment, so a label can\'t claim a result the record doesn\'t hold. The public site and the partner platform deploy separately against the same backend.'
                ],
                facts: [
                    { label: 'Stack', text: 'Next.js, React, TypeScript, Supabase, PostgreSQL' },
                    { label: 'Frontend', text: 'Tailwind CSS, shadcn/ui, Base UI, D3' },
                    { label: 'Email', text: 'Resend, Nodemailer' },
                    { label: 'Testing and CI', text: 'Vitest, GitHub Actions' },
                    { label: 'Roles', text: 'Farmer, lab, packager, retailer' },
                    { label: 'Status', text: 'Both applications live' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'Grading still has a manual step. Automating it is on the list, along with a marketplace for shops.',
                body: [],
                items: [
                    { title: 'Automated grading', text: 'Results scored without a manual step.' },
                    { title: 'Retail marketplace', text: 'Verified batches listed for shops.' },
                    { title: 'Impact numbers', text: 'Public totals of what has been verified.' },
                    { title: 'Export batches', text: 'Verified batches for buyers abroad.' }
                ]
            }
        ]
    },
    {
        id: 'quadnty',
        title: 'Quadnty',
        tagline: 'Simulator for people who want to build their first drone.',
        logo: 'images/quadnty.svg',
        art: 'quadnty',
        links: [{ label: 'quadnty.com', url: 'https://quadnty.com' }],
        socials: [{ label: 'Instagram', url: 'https://www.instagram.com/quadnty/', icon: 'fab fa-instagram' }],
        chapters: [
            {
                id: 'idea',
                heading: 'The idea',
                lead: 'Quadnty is a 3D browser game about building a drone and then having to fly it.',
                body: [
                    'I took a drone course and wanted to build one myself. The goal is a simulator where you make the mistakes first, and learn which parts and tools you need before you buy a kit.',
                    'You choose the parts and decide where the battery and camera sit. No part is marked good or bad. A bigger battery lasts longer and weighs more, and you find out in the air which of the two you noticed.',
                    'The flight controller holds a lopsided build level, as a real one does, and makes the motors on the heavy side work harder to do it.'
                ],
                items: [
                    { title: 'Workshop', text: 'Pick the parts, place them, and read the load on each motor. Some builds are too heavy to take off.' },
                    { title: 'Flying field', text: 'Fly among houses and trees, in wind. Watch from the ground, from behind the drone or through its own camera. The wrong battery can burn out a motor.' },
                    { title: 'Controls', text: 'The keyboard, one finger on the trackpad as a stick, or both hands in front of the laptop\'s camera: pinch thumb and finger to hold a stick.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'The flight physics is written for the game and tested by flying.',
                body: [
                    'The physics is its own TypeScript package with no dependencies: a rigid body with six degrees of freedom, plus motor, propeller, battery and air models. React draws the workshop and Three.js the drone.',
                    'The whole drone touches the world: it can slide on a slope, tip over or be pushed off a wall. MediaPipe finds the pilot\'s hands in the browser, and the camera picture never leaves the computer.',
                    'The numbers in the workshop and the behaviour in the air come from the same functions. Whole flights run as headless tests in Node, and the same seed and inputs reproduce the same flight.',
                    'The code is a monorepo of twelve packages, and lint rules enforce which of them may import which.'
                ],
                facts: [
                    { label: 'Stack', text: 'TypeScript, React, Three.js, Vite, Zod' },
                    { label: 'Hand tracking', text: 'MediaPipe' },
                    { label: 'Website', text: 'Cloudflare Workers, D1, Turnstile, Resend, Umami' },
                    { label: 'Physics', text: 'Six degrees of freedom, 1,000 steps a second' },
                    { label: 'Testing', text: 'Vitest, deterministic headless flights' },
                    { label: 'Status', text: 'In development, not public yet' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'From choosing parts to building the whole drone.',
                body: [],
                items: [
                    { title: 'A real kit', text: 'One five-inch kit you can buy, with every figure linked to its source.' },
                    { title: 'The full build', text: 'Screws, wiring, soldering and setup, where a mistake shows up in the tests or in the air.' }
                ]
            }
        ]
    }
];

/** Ids that products had before a rename, so links already shared keep opening them. */
const FORMER_IDS: Record<string, string> = { 'bambi-marketplace': 'bamitz' };

export function findProduct(id: string | null | undefined): PersonalProject | null {
    const current = FORMER_IDS[id ?? ''] ?? id;
    return PERSONAL_PROJECTS.find(p => p.id === current) ?? null;
}
