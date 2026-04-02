import { Board } from '../types/kanban'

const initialBoard: Board = {
  columns: [
    {
      id: 'col-1',
      title: 'Backlog',
      cards: [
        {
          id: 'card-1',
          title: 'Define project scope',
          details: 'Outline the MVP feature set and agree on tech stack with the team.',
        },
        {
          id: 'card-2',
          title: 'Set up CI pipeline',
          details: 'Configure GitHub Actions for lint, test, and build on every PR.',
        },
        {
          id: 'card-3',
          title: 'Design system tokens',
          details: 'Document color palette, typography scale, and spacing units.',
        },
      ],
    },
    {
      id: 'col-2',
      title: 'To Do',
      cards: [
        {
          id: 'card-4',
          title: 'User authentication',
          details: 'Implement login and registration with JWT tokens.',
        },
        {
          id: 'card-5',
          title: 'Dashboard layout',
          details: 'Build the main dashboard with sidebar navigation and content area.',
        },
        {
          id: 'card-6',
          title: 'API integration',
          details: 'Connect front end to REST API endpoints for data fetching.',
        },
      ],
    },
    {
      id: 'col-3',
      title: 'In Progress',
      cards: [
        {
          id: 'card-7',
          title: 'Kanban board UI',
          details: 'Build drag-and-drop board with columns and cards.',
        },
        {
          id: 'card-8',
          title: 'Unit test coverage',
          details: 'Write tests for all hooks and key components.',
        },
      ],
    },
    {
      id: 'col-4',
      title: 'Review',
      cards: [
        {
          id: 'card-9',
          title: 'Accessibility audit',
          details: 'Run axe-core and fix all critical accessibility issues.',
        },
        {
          id: 'card-10',
          title: 'Performance profiling',
          details: 'Profile with Lighthouse and address any bottlenecks.',
        },
      ],
    },
    {
      id: 'col-5',
      title: 'Done',
      cards: [
        {
          id: 'card-11',
          title: 'Project kickoff',
          details: 'Initial team meeting to align on goals and timelines.',
        },
        {
          id: 'card-12',
          title: 'Repository setup',
          details: 'Create GitHub repo, branch protection rules, and initial README.',
        },
      ],
    },
  ],
}

export default initialBoard
