import React from 'react';

type ChunkA = { text: string; deleted: boolean };
type ChunkB = { text: string; inserted: boolean };

type VisualDiffProps = {
  title: string;
  chunks: Array<ChunkA | ChunkB>;
  mode: 'A' | 'B';
};

export const VisualDiff: React.FC<VisualDiffProps> = ({ title, chunks, mode }) => {
  return (
    <div className="visual-diff">
      <h3 className="section-title">{title}</h3>
      <div className="diff-text" aria-label={title}>
        {chunks.map((c, i) => {
          const key = `${i}-${(c as any).text}`;
          const className = mode === 'A' ? ((c as ChunkA).deleted ? 'del' : '') : ((c as ChunkB).inserted ? 'ins' : '');
          return (
            <span key={key} className={className}>
              {(c as any).text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default VisualDiff;


