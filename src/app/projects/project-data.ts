import { Project, PersonalProject } from './project.model';

export const PROJECTS: Project[] = [
    {
        title: 'Radio Programming Final Project',
        description: 'A study of the Meshtastic LoRa device and its routing algorithms, followed by a controlled range experiment.',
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
        image: 'images/portfolio.webp',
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
        description: 'Hnefatafl, also known as Viking Chess, for two players on an 11x11 board. The attackers win by capturing the king, and the defenders win by getting the king to a corner.',
        image: 'images/viking.png',
        url: 'https://github.com/avihyb/VikingChess',
        languages: ['Java', 'JavaFX', 'Game']
    },
    {
        title: 'Geometric Shapes Simulator',
        description: 'Draw circles, rectangles, triangles, segments and polygons with the mouse, then move, rotate or scale them, and sort them by area or perimeter.',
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
        art: 'bambi',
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
                    { label: 'Stack', text: 'Flutter' },
                    { label: 'Platforms', text: 'iOS, Android, web' },
                    { label: 'Status', text: 'Live for barbers in Israel, beauty opening next' },
                    { label: 'Revenue', text: 'In-app payments and paid plans for pros, planned' },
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
        tagline: 'Cinematic video for businesses and individuals.',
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
                lead: 'Filming It All is a faceless cinematic brand. Its storefront covers production work, private sessions and, soon, prints and merch.',
                body: [
                    'Every page keeps the same black frame, handwritten wordmark and yellow asterisk. The portfolio is filtered by category, and each path through the site leads to a booking or an order.'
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
                lead: 'A static storefront built with Next.js.',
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
                lead: 'The shop opens next, along with booking directly from the page.',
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
        tagline: 'Lab-tested produce, with the result on the package.',
        logo: 'images/climate-support.png',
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
                    { label: 'Stack', text: 'Next.js, TypeScript' },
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
    }
];
