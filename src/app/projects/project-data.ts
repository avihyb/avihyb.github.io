import { Project, PersonalProject } from './project.model';

export const PROJECTS: Project[] = [
    {
        title: 'Radio Programming Final Project',
        description: 'A deep dive into the Meshtastic LoRa device and its routing algorithms, followed by a controlled range experiment.',
        image: 'images/lora.png',
        url: 'https://github.com/avihyb/meshstatic-project',
        languages: ['Research', 'Experiment']
    },
    {
        title: 'Subspace Clustering in High Dimensional Data',
        description: 'Seminar on the challenges of high-dimensional data, subspace clustering algorithms, and a PCA demonstration.',
        image: 'images/subspace-clustering.svg',
        url: 'https://www.linkedin.com/posts/avihyb_subspace-clustering-of-high-dimensional-data-activity-7286773604476706817-drVh?utm_source=share&utm_medium=member_desktop&rcm=ACoAADFRtMUBDLQSWGE8lekGoSxijuVHfGko5mk',
        languages: ['Python', 'Research']
    },
    {
        title: 'Operating Systems Final Project',
        description: 'Minimum spanning tree algorithms served over a socket, built with the Factory, Strategy, Pipeline (Active Object), Thread Pool, and Leader-Follower patterns.',
        image: 'images/mst.png',
        url: 'https://github.com/avihyb/OS_Final_Project',
        languages: ['C++']
    },
    {
        title: 'Personal Website & Portfolio',
        description: 'This site. An Angular app with routed pages, data-driven project and timeline content, and a hand-built design system, deployed to GitHub Pages.',
        image: 'images/mu.jpg',
        url: 'https://github.com/avihyb/avihyb.github.io',
        languages: ['Angular', 'TypeScript', 'HTML', 'CSS']
    },
    {
        title: 'Communication Networks Final Project',
        description: 'A Python implementation of QUIC-style stream multiplexing over UDP.',
        image: 'images/network.jpeg',
        url: 'https://github.com/avihyb/final-project-network',
        languages: ['Python']
    },
    {
        title: 'Viking Chess Game',
        description: 'A digital version of the ancient game Hnefatafl, also known as Viking Chess. Graphic User Interface (GUI) implemented using JavaFX. The game is played on a 11x11 board with two players: the attackers and the defenders. The attackers win by capturing the king, while the defenders win by moving the king to one of the four corner squares. The game features a custom board design, piece movement, and game logic. The game also includes a custom AI that can play against the player. The AI uses a minimax algorithm with alpha-beta pruning to determine the best move. The game also includes a custom game mode that allows the player to play against another player on the same computer',
        image: 'images/viking.png',
        url: 'https://github.com/avihyb/VikingChess',
        languages: ['Java', 'JavaFX', 'Game']
    },
    {
        title: 'Geometric Shapes Simulator',
        description: 'The GeoShapes Java Project is a comprehensive application that demonstrates object-oriented programming (OOP) principles, simple algorithms, and graphical user interface (GUI) implementation while focusing on geometric shapes and calculations.',
        image: 'images/geo.png',
        url: 'https://github.com/avihyb/GeoShapes-Java-Project',
        languages: ['Java']
    },
    {
        title: 'Trees Simulator',
        description: 'Tree data structures in C++ with custom iterators and a graphical view.',
        image: 'images/trees.png',
        url: 'https://github.com/avihyb/CPP-EX4',
        languages: ['C++']
    }
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
    {
        id: 'bambi-marketplace',
        title: 'Bambi',
        tagline: 'Book the right hair and beauty pro, anywhere.',
        logo: 'images/bambi.png',
        links: [
            { label: 'studiobambiapp.com', url: 'https://studiobambiapp.com', text: 'Company site' },
            { label: 'app.studiobambiapp.com', url: 'https://app.studiobambiapp.com', text: 'Open the web app' }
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
                lead: 'Hair and beauty are loyal, appointment-driven trades that still run on DMs and paper books. Bambi gives them one marketplace.',
                body: [
                    'Clients want a trusted pro nearby and a slot that fits. Pros want a full calendar without a suite of tools. Business owners want to run their team like a business. Today that is stitched together from Instagram, WhatsApp, and a notebook.',
                    'Bambi puts all three roles in one app. It launched with barbers in Israel, and the rest of beauty opens next, category by category, inside the same marketplace.'
                ],
                items: [
                    { title: 'Clients', text: 'Discover pros nearby and book a slot that fits.' },
                    { title: 'Pros', text: 'Manage availability and keep a full calendar.' },
                    { title: 'Owners', text: 'Run a storefront with the whole team inside.' }
                ],
                image: { src: 'images/bambi-example-2.webp', alt: 'A barber chair beside a phone running Bambi', side: 'right' }
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'Three roles, one codebase, one account model.',
                body: [
                    'The app is multi-tenant: many shops share one system. Each shop is isolated at the data layer, not in the interface, so access rules hold no matter which client sends the request.',
                    'Bookings are a state machine with idempotent transitions, so a retried or duplicated event lands on a single valid outcome. Roles are permissions on one account rather than separate apps, which keeps a single release process for three user types on iOS, Android and web.'
                ],
                facts: [
                    { label: 'Stack', text: 'Flutter' },
                    { label: 'Platforms', text: 'iOS, Android, web' },
                    { label: 'Status', text: 'Live for barbers in Israel, beauty opening next' },
                    { label: 'Revenue', text: 'In-app payments and paid plans for pros, planned' },
                    { label: 'Stage', text: 'Pre-seed, built by one founder' }
                ],
                image: { src: 'images/bambi-example.webp', alt: 'Clippers beside a phone running Bambi', side: 'left' }
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'The booking loop works. The next releases turn it into a business.',
                body: [],
                items: [
                    { title: 'Beauty categories', text: 'The Beauty tab opens one category at a time, beside barbers.' },
                    { title: 'In-app payments', text: 'Paid through the platform, confirmed only against a verified payment.' },
                    { title: 'Pro plans', text: 'Paid tiers for pros who want more from their page.' },
                    { title: 'Dynamic pricing', text: 'Prices that follow demand and the calendar.' }
                ]
            }
        ]
    },
    {
        id: 'filmingitall',
        title: 'Filming It All',
        tagline: 'Turning daily life into pure cinematic moments.',
        logo: 'images/filmingitall.png',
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
                lead: 'A production studio should feel like a film, not a brochure. Filming It All is a faceless cinematic brand with a storefront built to sell three things.',
                body: [
                    'The brand is the product: one black frame, a handwritten wordmark, a yellow asterisk, and a portfolio filtered by category. Every path ends in a booking or an order.'
                ],
                items: [
                    { title: 'Businesses', text: 'Production tiers: Essential, Production, Retainer.' },
                    { title: 'Individuals', text: 'Private cinematic sessions.' },
                    { title: 'Shop', text: 'Prints and merch, with the cart already built.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'A statically generated storefront with exactly one piece of client state.',
                body: [
                    'Every page is rendered at build time, so no server work runs on each request. The cart is the only client state. It lives in one store outside the component tree, so it survives navigation without extra wrappers.',
                    'Transitions live in the shared layout, so the frame stays on screen across routes instead of reloading with each page.'
                ],
                facts: [
                    { label: 'Stack', text: 'Next.js, React, Tailwind CSS' },
                    { label: 'Status', text: 'Live' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'The storefront is built. The next releases open the shop and let people book without sending a message.',
                body: [],
                items: [
                    { title: 'Prints and merch shop', text: 'The third revenue line, from the same storefront.' },
                    { title: 'Cart checkout', text: 'Payment on the cart that already holds the order.' },
                    { title: 'Video portfolio player', text: 'Reels playing inside the portfolio.' },
                    { title: 'Online booking', text: 'Sessions and tiers booked from the page.' }
                ]
            }
        ]
    },
    {
        id: 'climate-support',
        title: 'Climate Support',
        tagline: 'Measured proof of quality.',
        logo: 'images/climate-support.png',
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
                lead: 'Food quality is claimed on the label and rarely proven. Climate Support makes it measurable, and turns the proof into a price.',
                body: [
                    'A harvest is sampled, a lab measures its nutrient density, and the result is sealed to a QR code on the package.',
                    'Two connected products, both live: the landing site tells the story and routes each visitor to their path; the partner platform is where farms, labs, packagers, and retailers run the chain.'
                ],
                items: [
                    { title: 'Farmers', text: 'Earn a premium without organic certification.' },
                    { title: 'Shops', text: 'Source produce they can vouch for.' },
                    { title: 'Shoppers', text: 'Get proof instead of promises.' }
                ]
            },
            {
                id: 'build',
                heading: 'How it\'s built',
                lead: 'A chain of custody across four kinds of organization, modeled as one record and four permissions.',
                body: [
                    'A batch moves through four states: harvested, graded, sealed, on shelf. Each transition belongs to exactly one role, and each role can read only the records at its own step. Isolation is enforced below the application, so the same rules hold for every client.',
                    'Scanning the QR code on a package fetches the stored record at that moment, so a label can\'t claim a result the record doesn\'t hold. The public site and the partner platform deploy separately against the same backend.'
                ],
                facts: [
                    { label: 'Stack', text: 'Next.js, TypeScript' },
                    { label: 'Roles', text: 'Farmer, lab, packager, retailer' },
                    { label: 'Status', text: 'Both applications live' }
                ]
            },
            {
                id: 'next',
                heading: 'What\'s next',
                lead: 'The chain is running. The next releases make it faster, wider, and visible.',
                body: [],
                items: [
                    { title: 'Automated grading', text: 'Results scored without a manual step.' },
                    { title: 'Retail marketplace', text: 'Verified batches listed for shops.' },
                    { title: 'Impact numbers', text: 'What the chain has verified, made public.' },
                    { title: 'Export batches', text: 'Verified batches prepared for export.' }
                ]
            }
        ]
    }
];
