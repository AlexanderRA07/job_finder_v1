// Realistic sample job listings used as fallback when live sources are unreachable.
// All three experience levels represented across software / CS / programming roles.

const BASE_DATE = new Date('2026-05-28T00:00:00Z').getTime();
const daysAgo = n => new Date(BASE_DATE - n * 86400000).toISOString();

const MOCK_JOBS = [

  // ── ENTRY LEVEL ──────────────────────────────────────────────────────────

  {
    id: 'mock-e1', level: 'entry', source: 'The Muse',
    title: 'Junior Software Engineer',
    company: 'Stripe',
    location: 'Remote',
    tags: ['Python', 'REST APIs', 'PostgreSQL'],
    url: '#',
    posted: daysAgo(1),
    description: 'Join our payments infrastructure team. You\'ll work on customer-facing APIs, help triage bugs, and ship features under mentorship of senior engineers. Strong CS fundamentals required.'
  },
  {
    id: 'mock-e2', level: 'entry', source: 'Remotive',
    title: 'Associate Frontend Developer',
    company: 'Figma',
    location: 'San Francisco, CA / Remote',
    tags: ['React', 'TypeScript', 'CSS'],
    url: '#',
    posted: daysAgo(2),
    description: 'Build and maintain components in our design tool used by millions of designers. This role is great for recent grads comfortable with modern React and eager to learn.'
  },
  {
    id: 'mock-e3', level: 'entry', source: 'Arbeitnow',
    title: 'Entry-Level Backend Engineer',
    company: 'Notion',
    location: 'New York, NY',
    tags: ['Node.js', 'TypeScript', 'Redis'],
    url: '#',
    posted: daysAgo(3),
    description: 'Work on our core sync engine and database layer. You\'ll be paired with a mentor, ship real features within your first month, and participate in our weekly eng all-hands.'
  },
  {
    id: 'mock-e4', level: 'entry', source: 'We Work Remotely',
    title: 'Junior iOS Developer',
    company: 'Duolingo',
    location: 'Pittsburgh, PA / Remote',
    tags: ['Swift', 'SwiftUI', 'Xcode'],
    url: '#',
    posted: daysAgo(4),
    description: 'Help build the Duolingo iOS app used by over 500 million learners. You\'ll own small features end-to-end with support from our experienced mobile team.'
  },
  {
    id: 'mock-e5', level: 'entry', source: 'The Muse',
    title: 'Graduate Software Engineer',
    company: 'Cloudflare',
    location: 'Austin, TX',
    tags: ['Go', 'Rust', 'Networking'],
    url: '#',
    posted: daysAgo(5),
    description: 'Recent grads who love systems programming and networking. You\'ll rotate through our edge infrastructure, DNS, and Workers teams during a structured 6-month onboarding program.'
  },
  {
    id: 'mock-e6', level: 'entry', source: 'Remotive',
    title: 'Junior Full Stack Developer',
    company: 'Linear',
    location: 'Remote (US/EU)',
    tags: ['React', 'GraphQL', 'Node.js', 'Prisma'],
    url: '#',
    posted: daysAgo(6),
    description: 'Build features across our issue tracking product from database to UI. We\'re a small team; you\'ll have real impact from day one and grow fast in a high-trust environment.'
  },
  {
    id: 'mock-e7', level: 'entry', source: 'Arbeitnow',
    title: 'Junior Data Engineer',
    company: 'Databricks',
    location: 'San Francisco, CA',
    tags: ['Python', 'Apache Spark', 'SQL', 'dbt'],
    url: '#',
    posted: daysAgo(7),
    description: 'Join the data platform team building pipelines that process petabytes of customer data. Comfort with SQL and Python required; Spark experience a bonus.'
  },
  {
    id: 'mock-e8', level: 'entry', source: 'We Work Remotely',
    title: 'Associate Android Developer',
    company: 'Robinhood',
    location: 'Menlo Park, CA / Remote',
    tags: ['Kotlin', 'Jetpack Compose', 'Coroutines'],
    url: '#',
    posted: daysAgo(8),
    description: 'Build features for our Android app serving millions of retail investors. This entry-level role includes pair programming sessions, code reviews, and dedicated learning time.'
  },
  {
    id: 'mock-e9', level: 'entry', source: 'The Muse',
    title: 'Junior DevOps Engineer',
    company: 'HashiCorp',
    location: 'Remote',
    tags: ['Terraform', 'Kubernetes', 'AWS', 'CI/CD'],
    url: '#',
    posted: daysAgo(9),
    description: 'Support and improve our internal CI/CD infrastructure. Learn from the engineers who build the tools the world uses for infrastructure automation.'
  },
  {
    id: 'mock-e10', level: 'entry', source: 'Remotive',
    title: 'Entry-Level QA Engineer',
    company: 'Vercel',
    location: 'Remote',
    tags: ['Playwright', 'Jest', 'TypeScript'],
    url: '#',
    posted: daysAgo(10),
    description: 'Write automated tests for our frontend deployment platform. You\'ll work closely with product engineers and own quality for specific feature areas.'
  },
  {
    id: 'mock-e11', level: 'entry', source: 'Arbeitnow',
    title: 'Junior Machine Learning Engineer',
    company: 'Hugging Face',
    location: 'Remote',
    tags: ['Python', 'PyTorch', 'Transformers'],
    url: '#',
    posted: daysAgo(2),
    description: 'Work on open-source ML tooling used by hundreds of thousands of researchers. Ideal for someone finishing an ML-adjacent degree with hands-on project experience.'
  },
  {
    id: 'mock-e12', level: 'entry', source: 'We Work Remotely',
    title: 'Associate Site Reliability Engineer',
    company: 'PagerDuty',
    location: 'Remote (Americas)',
    tags: ['Linux', 'Python', 'Prometheus', 'Kubernetes'],
    url: '#',
    posted: daysAgo(12),
    description: 'Join our on-call culture as an associate SRE. You\'ll shadow senior engineers, build runbooks, and gradually take on on-call rotations for non-critical services.'
  },

  // ── MID LEVEL ────────────────────────────────────────────────────────────

  {
    id: 'mock-m1', level: 'mid', source: 'The Muse',
    title: 'Software Engineer II — Infrastructure',
    company: 'GitHub',
    location: 'Remote',
    tags: ['Go', 'Kubernetes', 'MySQL', 'gRPC'],
    url: '#',
    posted: daysAgo(1),
    description: 'Build the internal platform that tens of thousands of GitHub engineers rely on daily. You\'ll design distributed systems, drive reliability improvements, and mentor junior teammates.'
  },
  {
    id: 'mock-m2', level: 'mid', source: 'Remotive',
    title: 'Full Stack Engineer',
    company: 'Planetscale',
    location: 'Remote',
    tags: ['Rails', 'React', 'MySQL', 'TypeScript'],
    url: '#',
    posted: daysAgo(2),
    description: 'Own features from RFC to rollout for our database-as-a-service product. We value engineers who think deeply about tradeoffs and communicate their reasoning clearly.'
  },
  {
    id: 'mock-m3', level: 'mid', source: 'Arbeitnow',
    title: 'Backend Engineer — Payments',
    company: 'Shopify',
    location: 'Remote (Canada preferred)',
    tags: ['Ruby', 'Rails', 'Kafka', 'MySQL'],
    url: '#',
    posted: daysAgo(3),
    description: 'Build resilient payment processing systems handling billions in GMV. You\'ll work across the stack to design and deliver critical financial infrastructure.'
  },
  {
    id: 'mock-m4', level: 'mid', source: 'We Work Remotely',
    title: 'Frontend Engineer — Design Systems',
    company: 'Airbnb',
    location: 'San Francisco, CA / Remote',
    tags: ['React', 'TypeScript', 'Storybook', 'Accessibility'],
    url: '#',
    posted: daysAgo(3),
    description: 'Maintain and evolve the DLS (Design Language System) powering all of Airbnb\'s web surfaces. Strong React internals knowledge and accessibility expertise required.'
  },
  {
    id: 'mock-m5', level: 'mid', source: 'The Muse',
    title: 'Android Engineer',
    company: 'Spotify',
    location: 'Stockholm, Sweden / Remote (EU)',
    tags: ['Kotlin', 'Coroutines', 'MVVM', 'Dagger'],
    url: '#',
    posted: daysAgo(4),
    description: 'Work on the Spotify Android app used by 600M+ users. You\'ll improve audio playback, offline caching, and help define our architecture migration to Compose.'
  },
  {
    id: 'mock-m6', level: 'mid', source: 'Remotive',
    title: 'Platform Engineer',
    company: 'Tailscale',
    location: 'Remote',
    tags: ['Go', 'WireGuard', 'Kubernetes', 'AWS'],
    url: '#',
    posted: daysAgo(5),
    description: 'Build Tailscale\'s internal developer platform — deployment, observability, and build systems. Strong Go skills and passion for developer experience required.'
  },
  {
    id: 'mock-m7', level: 'mid', source: 'Arbeitnow',
    title: 'Data Engineer',
    company: 'dbt Labs',
    location: 'Remote',
    tags: ['Python', 'Spark', 'dbt', 'Snowflake'],
    url: '#',
    posted: daysAgo(6),
    description: 'Build the data infrastructure powering dbt Cloud analytics. You\'ll work with large-scale data pipelines and help customers adopt best practices in analytics engineering.'
  },
  {
    id: 'mock-m8', level: 'mid', source: 'We Work Remotely',
    title: 'iOS Engineer — Core Experience',
    company: 'Notion',
    location: 'Remote',
    tags: ['Swift', 'SwiftUI', 'Core Data', 'Combine'],
    url: '#',
    posted: daysAgo(7),
    description: 'Improve the core Notion iOS experience — blocks, real-time sync, and offline support. You\'ll collaborate closely with product design and backend teams.'
  },
  {
    id: 'mock-m9', level: 'mid', source: 'The Muse',
    title: 'Machine Learning Engineer',
    company: 'Cohere',
    location: 'Toronto, Canada / Remote',
    tags: ['Python', 'PyTorch', 'CUDA', 'Triton'],
    url: '#',
    posted: daysAgo(8),
    description: 'Train and deploy large language models at scale. You\'ll work on fine-tuning pipelines, inference optimization, and evaluation frameworks for production LLMs.'
  },
  {
    id: 'mock-m10', level: 'mid', source: 'Remotive',
    title: 'Security Engineer',
    company: 'Snyk',
    location: 'Remote (UK/EU preferred)',
    tags: ['Python', 'Node.js', 'SAST', 'OWASP'],
    url: '#',
    posted: daysAgo(9),
    description: 'Build security scanning tools used by developers worldwide. You\'ll design detection rules, improve vulnerability databases, and ship product security features.'
  },
  {
    id: 'mock-m11', level: 'mid', source: 'Arbeitnow',
    title: 'Site Reliability Engineer',
    company: 'Datadog',
    location: 'New York, NY / Remote',
    tags: ['Python', 'Go', 'Kubernetes', 'Terraform'],
    url: '#',
    posted: daysAgo(10),
    description: 'Ensure reliability of Datadog\'s observability platform at scale. You\'ll own SLOs for critical services, build runbooks, drive post-mortems, and improve our automation.'
  },
  {
    id: 'mock-m12', level: 'mid', source: 'We Work Remotely',
    title: 'Embedded Systems Engineer',
    company: 'Particle Industries',
    location: 'Remote',
    tags: ['C', 'C++', 'RTOS', 'BLE', 'MQTT'],
    url: '#',
    posted: daysAgo(11),
    description: 'Develop firmware for IoT devices deployed in industrial and commercial environments. Experience with real-time systems and low-level hardware debugging required.'
  },
  {
    id: 'mock-m13', level: 'mid', source: 'The Muse',
    title: 'Cloud Infrastructure Engineer',
    company: 'Fastly',
    location: 'Remote (Americas)',
    tags: ['AWS', 'Terraform', 'Rust', 'CDN'],
    url: '#',
    posted: daysAgo(4),
    description: 'Design and operate the global CDN edge infrastructure serving trillions of requests per month. Strong networking fundamentals and distributed systems experience required.'
  },

  // ── SENIOR LEVEL ─────────────────────────────────────────────────────────

  {
    id: 'mock-s1', level: 'senior', source: 'The Muse',
    title: 'Senior Software Engineer — Compiler',
    company: 'Apple',
    location: 'Cupertino, CA',
    tags: ['C++', 'LLVM', 'Swift', 'Compilers'],
    url: '#',
    posted: daysAgo(1),
    description: 'Work on the Swift compiler and LLVM backend. You\'ll own large subsystems, drive language evolution proposals, and collaborate with the open-source community.'
  },
  {
    id: 'mock-s2', level: 'senior', source: 'Remotive',
    title: 'Staff Engineer — Distributed Systems',
    company: 'Cockroach Labs',
    location: 'Remote',
    tags: ['Go', 'Raft', 'SQL', 'Distributed Storage'],
    url: '#',
    posted: daysAgo(2),
    description: 'Drive technical direction for CockroachDB\'s consensus and replication layer. You\'ll lead cross-team design reviews, define architecture for multi-year initiatives, and shape engineering culture.'
  },
  {
    id: 'mock-s3', level: 'senior', source: 'Arbeitnow',
    title: 'Senior Backend Engineer — Search',
    company: 'Elastic',
    location: 'Remote',
    tags: ['Java', 'Elasticsearch', 'Lucene', 'Kafka'],
    url: '#',
    posted: daysAgo(3),
    description: 'Improve relevance, performance, and scalability of Elasticsearch. You\'ll design new query features, optimize the JVM-level search path, and mentor engineers across the search team.'
  },
  {
    id: 'mock-s4', level: 'senior', source: 'We Work Remotely',
    title: 'Senior Frontend Engineer',
    company: 'Vercel',
    location: 'Remote',
    tags: ['React', 'Next.js', 'TypeScript', 'Edge Runtime'],
    url: '#',
    posted: daysAgo(3),
    description: 'Own the Vercel dashboard and edge tooling UI. You\'ll set technical standards for the frontend org, run hiring panels, and drive DX improvements across our web products.'
  },
  {
    id: 'mock-s5', level: 'senior', source: 'The Muse',
    title: 'Principal Engineer — ML Platform',
    company: 'OpenAI',
    location: 'San Francisco, CA',
    tags: ['Python', 'PyTorch', 'CUDA', 'Kubernetes', 'Infrastructure'],
    url: '#',
    posted: daysAgo(4),
    description: 'Define the technical vision for our training and inference infrastructure. You\'ll work with research leads to ship faster training runs and more efficient serving at massive scale.'
  },
  {
    id: 'mock-s6', level: 'senior', source: 'Remotive',
    title: 'Senior iOS Engineer — Privacy',
    company: 'DuckDuckGo',
    location: 'Remote',
    tags: ['Swift', 'SwiftUI', 'WebKit', 'Privacy Engineering'],
    url: '#',
    posted: daysAgo(5),
    description: 'Lead privacy-critical features in our iOS browser. You\'ll design tracker blocking mechanisms, work directly with WebKit internals, and represent DuckDuckGo in standards bodies.'
  },
  {
    id: 'mock-s7', level: 'senior', source: 'Arbeitnow',
    title: 'Senior DevOps / Platform Engineer',
    company: 'GitLab',
    location: 'Remote',
    tags: ['Ruby', 'Go', 'Kubernetes', 'Helm', 'Terraform'],
    url: '#',
    posted: daysAgo(6),
    description: 'Own GitLab\'s self-managed deployment infrastructure and improve our Kubernetes Operator. This is a high-scope role with direct customer impact on thousands of enterprises.'
  },
  {
    id: 'mock-s8', level: 'senior', source: 'We Work Remotely',
    title: 'Lead Data Engineer',
    company: 'Confluent',
    location: 'Remote (US)',
    tags: ['Kafka', 'Flink', 'Java', 'Scala', 'Avro'],
    url: '#',
    posted: daysAgo(7),
    description: 'Lead the team building real-time streaming data products on top of Kafka. You\'ll set data architecture standards, run sprint planning, and own the roadmap for our data platform.'
  },
  {
    id: 'mock-s9', level: 'senior', source: 'The Muse',
    title: 'Senior Security Engineer — AppSec',
    company: 'Cloudflare',
    location: 'Remote',
    tags: ['Rust', 'Go', 'Penetration Testing', 'TLS', 'Zero Trust'],
    url: '#',
    posted: daysAgo(8),
    description: 'Secure systems processing over 20% of global internet traffic. You\'ll run threat models, lead red team exercises, and drive security-by-design across our product engineering teams.'
  },
  {
    id: 'mock-s10', level: 'senior', source: 'Remotive',
    title: 'Senior Android Engineer — Performance',
    company: 'Instagram',
    location: 'Menlo Park, CA / Remote',
    tags: ['Kotlin', 'Java', 'NDK', 'Systrace', 'Perfetto'],
    url: '#',
    posted: daysAgo(9),
    description: 'Own startup time, scroll performance, and memory health of the Instagram Android app used by 2B+ users. Deep JVM and Android runtime expertise required.'
  },
  {
    id: 'mock-s11', level: 'senior', source: 'Arbeitnow',
    title: 'Staff Software Engineer — Cloud Architecture',
    company: 'HashiCorp',
    location: 'Remote',
    tags: ['Go', 'Terraform', 'AWS', 'Azure', 'GCP'],
    url: '#',
    posted: daysAgo(10),
    description: 'Define the next-generation multi-cloud architecture for HCP (HashiCorp Cloud Platform). You\'ll advise product teams, write ADRs, and mentor a team of 8 engineers.'
  },
  {
    id: 'mock-s12', level: 'senior', source: 'We Work Remotely',
    title: 'Senior Embedded / Firmware Engineer',
    company: 'SpaceX',
    location: 'Hawthorne, CA',
    tags: ['C', 'C++', 'RTOS', 'CAN bus', 'Fault Tolerance'],
    url: '#',
    posted: daysAgo(11),
    description: 'Develop flight software for Starship and Falcon avionics. You\'ll own safety-critical subsystems, design for fault tolerance, and work directly with hardware teams during integration.'
  },
  {
    id: 'mock-s13', level: 'senior', source: 'The Muse',
    title: 'Director of Engineering — Developer Experience',
    company: 'Stripe',
    location: 'San Francisco, CA / Remote',
    tags: ['Engineering Leadership', 'TypeScript', 'CI/CD', 'Productivity'],
    url: '#',
    posted: daysAgo(2),
    description: 'Lead the DX org (20+ engineers) building the internal tooling, build systems, and developer platforms that power all of Stripe\'s product engineering. Mix of technical vision and people management.'
  }
];

module.exports = MOCK_JOBS;
