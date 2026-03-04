import React from 'react';

const StatusIndicator = ({ status, className = '' }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'success':
        return {
          color: 'bg-github-success',
          tooltip: 'Build passing',
          icon: '✓'
        };
      case 'failure':
        return {
          color: 'bg-github-danger',
          tooltip: 'Build failing',
          icon: '✗'
        };
      case 'pending':
        return {
          color: 'bg-github-warning animate-pulse-soft',
          tooltip: 'Build in progress',
          icon: '●'
        };
      case 'cancelled':
        return {
          color: 'bg-github-warning',
          tooltip: 'Build cancelled',
          icon: '◐'
        };
      case 'no-ci':
        return {
          color: 'bg-gray-500',
          tooltip: 'No CI configured',
          icon: '○'
        };
      case 'unknown':
      default:
        return {
          color: 'bg-gray-500',
          tooltip: 'Unknown status',
          icon: '?'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <div
      className={`status-dot ${config.color} ${className}`}
      title={config.tooltip}
      role="status"
      aria-label={config.tooltip}
    >
      <span className="sr-only">{config.tooltip}</span>
    </div>
  );
};

export default StatusIndicator;