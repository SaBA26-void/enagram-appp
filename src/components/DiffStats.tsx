import React from 'react';

type DiffStatsProps = {
  durationMs: number;
  deletions: number;
  insertions: number;
};

export const DiffStats: React.FC<DiffStatsProps> = ({ durationMs, deletions, insertions }) => {
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-label">Comparison completed in</span>
        <span className="stat-value">{durationMs.toFixed(4)} mS</span>
      </div>
      <div className="stat">
        <span className="stat-label">Deletions</span>
        <span className="stat-value">{deletions}</span>
      </div>
      <div className="stat">
        <span className="stat-label">Insertions</span>
        <span className="stat-value">{insertions}</span>
      </div>
    </div>
  );
};

export default DiffStats;


