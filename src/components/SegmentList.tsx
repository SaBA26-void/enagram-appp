import React from 'react';
import { DiffSegment } from '../utils/diff';

type SegmentListProps = {
  title: string;
  sourceLabel: string;
  sourceValue: string;
  segments: DiffSegment[];
  color: 'red' | 'green';
};

export const SegmentList: React.FC<SegmentListProps> = ({ title, sourceLabel, sourceValue, segments, color }) => {
  return (
    <div className="segment-list">
      <h3 className="section-title">{title}</h3>
      <div className="segment-source">
        <span className="segment-source-label">{sourceLabel}:</span>
        <span className="segment-source-value">"{sourceValue}"</span>
      </div>
      <div className="segment-items">
        {segments.length === 0 ? (
          <div className="segment-empty">None</div>
        ) : (
          segments.map((s, i) => (
            <div key={i} className={`segment-item ${color}`}>
              <span className="segment-index">[{i}]</span>
              <span> start:{s.start}, len:{s.length}, char:"{s.char}"</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SegmentList;


