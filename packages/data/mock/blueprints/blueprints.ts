import { Blueprint } from '@nexus/types'

export const MOCK_BLUEPRINTS: Blueprint[] = [
  {
    id: 'bp-1',
    name: 'Nexus E-Commerce',
    description: 'A scalable, modular e-commerce platform with Headless UI.',
    source: 'github',
    url: 'https://github.com/nexus/ecommerce',
    type: 'fullstack',
    techStack: [
      { name: 'TypeScript', category: 'language' },
      { name: 'Next.js', category: 'framework' },
      { name: 'Tailwind CSS', category: 'library' },
      { name: 'Prisma', category: 'tool' },
    ],
    structure: [
      {
        name: 'apps',
        type: 'folder',
        children: [
          { name: 'storefront', type: 'folder' },
          { name: 'admin', type: 'folder' },
        ]
      },
      {
        name: 'packages',
        type: 'folder',
        children: [
          { name: 'ui', type: 'folder' },
          { name: 'database', type: 'folder' },
        ]
      }
    ],
    patterns: [
      {
        id: 'pat-1',
        name: 'Repository Pattern',
        description: 'Abstracts data access logic used in the API.',
        category: 'architecture'
      },
      {
        id: 'pat-2',
        name: 'Cart Context Provider',
        description: 'Global state management for shopping cart.',
        category: 'component'
      }
    ],
    entryPoints: ['apps/storefront/pages/index.tsx'],
    tags: ['ecommerce', 'headless', 'monorepo'],
    createdAt: new Date('2024-01-15T10:00:00Z'),
    updatedAt: new Date('2024-03-20T14:30:00Z')
  },
  {
    id: 'bp-2',
    name: 'Local Finance Tracker',
    description: 'Personal finance dashboard running locally.',
    source: 'local',
    url: '/Users/demo/finance-tracker',
    type: 'ui',
    techStack: [
      { name: 'JavaScript', category: 'language' },
      { name: 'React', category: 'framework' },
      { name: 'Chart.js', category: 'library' },
    ],
    structure: [
      { name: 'src', type: 'folder', children: [
        { name: 'components', type: 'folder' },
        { name: 'App.js', type: 'file' }
      ]}
    ],
    patterns: [
      { 
        id: 'pat-3', 
        name: 'Dashboard Layout', 
        description: 'Grid-based layout for widgets.', 
        category: 'design'
      }
    ],
    entryPoints: ['src/index.js'],
    tags: ['finance', 'dashboard', 'charts'],
    createdAt: new Date('2024-02-10T09:00:00Z'),
    updatedAt: new Date('2024-02-10T09:00:00Z'),
    isFavorite: true
  }
]
