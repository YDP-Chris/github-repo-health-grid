import React from 'react';
import StatusIndicator from './StatusIndicator.jsx';
import { getBuildStatus, getOwnershipType } from '../utils/apiHelpers.js';
import { formatRelativeTime, getDaysSinceUpdate, getActivityLevel, formatNumber } from '../utils/dateHelpers.js';

const RepoCard = ({ repository, viewerLogin }) => {
  const buildStatus = getBuildStatus(repository);
  const ownershipType = getOwnershipType(repository, viewerLogin);
  const daysSinceUpdate = getDaysSinceUpdate(repository.updatedAt);
  const activityLevel = getActivityLevel(daysSinceUpdate);

  const activityColors = {
    'very-active': 'text-github-success',
    'active': 'text-github-success',
    'moderate': 'text-github-warning',
    'inactive': 'text-github-secondary',
    'stale': 'text-github-danger',
  };

  return (
    <div className="card group hover:shadow-lg transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-github-primary truncate">
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-github-accent transition-colors"
              >
                {repository.name}
              </a>
            </h3>
            {repository.isPrivate && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-github-warning text-github-bg">
                Private
              </span>
            )}
          </div>
          <p className="text-xs text-github-secondary">
            {repository.nameWithOwner}
          </p>
        </div>

        {/* Build Status */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <StatusIndicator status={buildStatus.status} />
        </div>
      </div>

      {/* Description */}
      {repository.description && (
        <p className="text-sm text-github-secondary mb-3 line-clamp-2">
          {repository.description}
        </p>
      )}

      {/* Metrics Row */}
      <div className="flex items-center justify-between text-xs text-github-secondary mb-3">
        <div className="flex items-center gap-4">
          {/* Stars */}
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{formatNumber(repository.stargazerCount)}</span>
          </div>

          {/* Open Issues */}
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{repository.issues.totalCount}</span>
          </div>

          {/* Pull Requests */}
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
            </svg>
            <span>{repository.pullRequests.totalCount}</span>
          </div>
        </div>

        {/* Ownership Type */}
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          ownershipType === 'personal'
            ? 'bg-github-accent/10 text-github-accent'
            : 'bg-github-warning/10 text-github-warning'
        }`}>
          {ownershipType === 'personal' ? 'Personal' : 'Org'}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-github-border">
        {/* Language */}
        <div className="flex items-center gap-2">
          {repository.primaryLanguage && (
            <>
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: repository.primaryLanguage.color || '#858585' }}
              />
              <span className="text-xs text-github-secondary">
                {repository.primaryLanguage.name}
              </span>
            </>
          )}
        </div>

        {/* Last Updated */}
        <div className={`text-xs ${activityColors[activityLevel]}`}>
          {formatRelativeTime(repository.updatedAt)}
        </div>
      </div>

      {/* Topics/Tags */}
      {repository.repositoryTopics?.nodes?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-github-border">
          {repository.repositoryTopics.nodes.slice(0, 3).map((topic, index) => (
            <span
              key={index}
              className="inline-block px-2 py-1 text-xs bg-github-accent/10 text-github-accent rounded-full"
            >
              {topic.topic.name}
            </span>
          ))}
          {repository.repositoryTopics.nodes.length > 3 && (
            <span className="text-xs text-github-secondary">
              +{repository.repositoryTopics.nodes.length - 3}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default RepoCard;