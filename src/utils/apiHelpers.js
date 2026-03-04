// Helper functions for processing GitHub API responses
export function getBuildStatus(repository) {
  const defaultBranch = repository.defaultBranchRef;

  if (!defaultBranch || !defaultBranch.target) {
    return { status: 'unknown', color: 'bg-gray-500' };
  }

  const target = defaultBranch.target;

  // Check GitHub Actions (checkSuites)
  if (target.checkSuites?.nodes?.length > 0) {
    const latestCheckSuite = target.checkSuites.nodes[0];

    if (latestCheckSuite.status === 'COMPLETED') {
      if (latestCheckSuite.conclusion === 'SUCCESS') {
        return { status: 'success', color: 'bg-github-success' };
      } else if (latestCheckSuite.conclusion === 'FAILURE') {
        return { status: 'failure', color: 'bg-github-danger' };
      } else if (latestCheckSuite.conclusion === 'CANCELLED') {
        return { status: 'cancelled', color: 'bg-github-warning' };
      }
    } else if (latestCheckSuite.status === 'IN_PROGRESS') {
      return { status: 'pending', color: 'bg-github-warning animate-pulse-soft' };
    }
  }

  // Check legacy status API
  if (target.status?.state) {
    const state = target.status.state;
    switch (state) {
      case 'SUCCESS':
        return { status: 'success', color: 'bg-github-success' };
      case 'FAILURE':
      case 'ERROR':
        return { status: 'failure', color: 'bg-github-danger' };
      case 'PENDING':
        return { status: 'pending', color: 'bg-github-warning animate-pulse-soft' };
      default:
        return { status: 'unknown', color: 'bg-gray-500' };
    }
  }

  return { status: 'no-ci', color: 'bg-gray-500' };
}

export function getOwnershipType(repository, viewerLogin) {
  return repository.owner.login === viewerLogin ? 'personal' : 'organization';
}

export function sortRepositories(repositories, sortBy) {
  const sorted = [...repositories];

  switch (sortBy) {
    case 'activity':
      return sorted.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    case 'stars':
      return sorted.sort((a, b) => b.stargazerCount - a.stargazerCount);
    case 'issues':
      return sorted.sort((a, b) => b.issues.totalCount - a.issues.totalCount);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'created':
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    default:
      return sorted;
  }
}

export function filterRepositories(repositories, filter, viewerLogin) {
  switch (filter) {
    case 'personal':
      return repositories.filter(repo => repo.owner.login === viewerLogin);
    case 'organization':
      return repositories.filter(repo => repo.owner.login !== viewerLogin);
    case 'public':
      return repositories.filter(repo => !repo.isPrivate);
    case 'private':
      return repositories.filter(repo => repo.isPrivate);
    case 'all':
    default:
      return repositories;
  }
}

export function processRepositoryData(data) {
  if (!data || !data.viewer) {
    return { repositories: [], viewerLogin: '', totalCount: 0 };
  }

  return {
    repositories: data.viewer.repositories.nodes,
    viewerLogin: data.viewer.login,
    totalCount: data.viewer.repositories.totalCount,
    pageInfo: data.viewer.repositories.pageInfo
  };
}