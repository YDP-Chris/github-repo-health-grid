# GitHub Repository Health Grid

A visual dashboard that displays all your GitHub repositories with health indicators, build status, and activity metrics at a glance. Built with React 18, Tailwind CSS, and GitHub's GraphQL API.

![GitHub Repo Health Grid](https://github.com/user-attachments/assets/placeholder-image.png)

## Features

### 🏥 Repository Health Monitoring
- **Build Status**: Visual indicators for CI/CD pipeline status (GitHub Actions, legacy status checks)
- **Activity Tracking**: Days since last commit with color-coded freshness indicators
- **Issue Management**: Open issues and pull requests count
- **Star Tracking**: Repository popularity metrics

### 🔍 Advanced Filtering & Sorting
- **Filter by Ownership**: Personal repositories vs. organization repositories
- **Visibility Filters**: Public vs. private repositories
- **Sort Options**: By activity, stars, issues, name, or creation date
- **Real-time Updates**: Refresh data on demand

### 📱 Mobile-First Design
- Responsive grid layout that adapts to any screen size
- Touch-friendly interface optimized for mobile devices
- Clean, GitHub-inspired dark theme

### 🔐 Secure Token Management
- GitHub Personal Access Token stored securely in localStorage
- Token validation with helpful error messages
- Easy token management (show/hide/remove)

## Quick Start

### Prerequisites
- A GitHub account
- A GitHub Personal Access Token with `repo` and `read:user` permissions

### 1. Create a GitHub Personal Access Token
1. Go to [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token" (classic)
3. Select scopes: `repo`, `read:user`
4. Copy the generated token

### 2. Run the Application
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### 3. Connect Your GitHub Account
1. Open the application in your browser
2. Enter your GitHub Personal Access Token
3. Your repository dashboard will load automatically

## Technology Stack

- **Frontend**: React 18 with functional components and hooks
- **Styling**: Tailwind CSS with custom GitHub-inspired theme
- **API**: GitHub GraphQL API v4 for efficient data fetching
- **Build Tool**: Vite for fast development and optimized production builds
- **State Management**: React hooks (useState, useEffect, custom hooks)
- **Storage**: localStorage for secure token persistence

## API Integration

The application uses GitHub's GraphQL API to efficiently fetch repository data:

```graphql
query GetRepositories($first: Int!, $after: String) {
  viewer {
    repositories(first: $first, after: $after, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        name
        stargazerCount
        issues(states: OPEN) { totalCount }
        defaultBranchRef {
          target {
            ... on Commit {
              status { state }
              checkSuites(last: 1) { nodes { conclusion } }
            }
          }
        }
        # ... more fields
      }
    }
  }
}
```

### Rate Limits
- **GitHub API**: 5,000 requests per hour for authenticated users
- **Rate Limit Monitoring**: Real-time display of remaining API calls
- **Efficient Queries**: Single GraphQL query fetches all necessary data

## Build Status Indicators

| Status | Color | Description |
|--------|-------|-------------|
| ✅ Success | Green | All checks passing |
| ❌ Failure | Red | One or more checks failed |
| ⚠️ Pending | Orange (pulsing) | Checks in progress |
| ⚫ No CI | Gray | No CI/CD configured |

## Activity Levels

| Level | Color | Time Range |
|-------|-------|------------|
| Very Active | Green | 0-1 days |
| Active | Green | 2-7 days |
| Moderate | Yellow | 8-30 days |
| Inactive | Gray | 31-90 days |
| Stale | Red | 90+ days |

## Development

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Type check (if using TypeScript)
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration required

### Other Platforms
The application is a standard Vite React app and can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## Project Structure

```
src/
├── components/
│   ├── RepoCard.jsx          # Individual repository card
│   ├── RepoGrid.jsx          # Grid container and layout
│   ├── TokenInput.jsx        # GitHub token input form
│   ├── FilterControls.jsx    # Filter and sort controls
│   └── StatusIndicator.jsx   # Build status visual indicator
├── hooks/
│   ├── useGitHubAPI.js       # GitHub API integration
│   └── useLocalStorage.js    # Token persistence
├── utils/
│   ├── githubQueries.js      # GraphQL query definitions
│   ├── dateHelpers.js        # Date formatting utilities
│   └── apiHelpers.js         # API response processing
└── App.jsx                   # Main application component
```

## Security & Privacy

- **No Server Required**: All data processing happens in your browser
- **Local Storage Only**: GitHub tokens are stored locally and never transmitted to any server except GitHub
- **HTTPS Only**: All GitHub API communications use secure HTTPS
- **No Analytics**: No user tracking or data collection

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/your-username/github-repo-health-grid/issues)
- **GitHub API Documentation**: [GraphQL API v4](https://docs.github.com/en/graphql)
- **Personal Access Tokens**: [Token Management Guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

---

**Built with ❤️ for developers who manage multiple GitHub repositories**