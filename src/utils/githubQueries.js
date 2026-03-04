// GraphQL query to fetch repository data efficiently
export const REPOSITORIES_QUERY = `
  query GetRepositories($first: Int!, $after: String) {
    viewer {
      login
      repositories(first: $first, after: $after, orderBy: {field: UPDATED_AT, direction: DESC}) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          name
          nameWithOwner
          description
          url
          isPrivate
          stargazerCount
          forkCount
          primaryLanguage {
            name
            color
          }
          updatedAt
          pushedAt
          createdAt
          owner {
            login
            __typename
          }
          issues(states: OPEN) {
            totalCount
          }
          pullRequests(states: OPEN) {
            totalCount
          }
          defaultBranchRef {
            name
            target {
              ... on Commit {
                status {
                  state
                  contexts {
                    state
                    context
                    targetUrl
                  }
                }
                checkSuites(last: 1) {
                  nodes {
                    status
                    conclusion
                    checkRuns(last: 5) {
                      nodes {
                        name
                        status
                        conclusion
                      }
                    }
                  }
                }
              }
            }
          }
          repositoryTopics(first: 10) {
            nodes {
              topic {
                name
              }
            }
          }
          licenseInfo {
            name
            spdxId
          }
        }
      }
    }
  }
`;

export const RATE_LIMIT_QUERY = `
  query GetRateLimit {
    rateLimit {
      limit
      cost
      remaining
      resetAt
    }
  }
`;