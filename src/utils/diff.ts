export type DiffSegment = {
  start: number;
  length: number;
  char: string;
};

export type DiffResult = {
  deletions: DiffSegment[]; 
  insertions: DiffSegment[]; 
  highlightedA: Array<{ text: string; deleted: boolean }>;
  highlightedB: Array<{ text: string; inserted: boolean }>;
};


function computeLcsTable(aChars: string[], bChars: string[]): number[][] {
  const rows = aChars.length + 1;
  const cols = bChars.length + 1;
  const table: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      if (aChars[i - 1] === bChars[j - 1]) {
        table[i][j] = table[i - 1][j - 1] + 1;
      } else {
        table[i][j] = Math.max(table[i - 1][j], table[i][j - 1]);
      }
    }
  }
  return table;
}


type Op = { type: 'equal' | 'delete' | 'insert'; char?: string; aIndex?: number; bIndex?: number };

function backtrackOps(aChars: string[], bChars: string[], table: number[][]): Op[] {
  const ops: Op[] = [];
  let i = aChars.length;
  let j = bChars.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && aChars[i - 1] === bChars[j - 1]) {
      ops.push({ type: 'equal', char: aChars[i - 1], aIndex: i - 1, bIndex: j - 1 });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || table[i][j - 1] >= table[i - 1][j])) {
      ops.push({ type: 'insert', char: bChars[j - 1], bIndex: j - 1 });
      j--;
    } else if (i > 0 && (j === 0 || table[i][j - 1] < table[i - 1][j])) {
      ops.push({ type: 'delete', char: aChars[i - 1], aIndex: i - 1 });
      i--;
    }
  }
  ops.reverse();
  return ops;
}

function groupSegments(ops: Op[]): { delSegs: DiffSegment[]; insSegs: DiffSegment[] } {
  const delSegs: DiffSegment[] = [];
  const insSegs: DiffSegment[] = [];


  let currentDelStart: number | null = null;
  let currentDelLen = 0;
  let currentDelChars: string[] = [];


  let currentInsStart: number | null = null;
  let currentInsLen = 0;
  let currentInsChars: string[] = [];

  const flushDel = () => {
    if (currentDelStart !== null && currentDelLen > 0) {

      for (let k = 0; k < currentDelLen; k++) {
        delSegs.push({ start: currentDelStart + k, length: 1, char: currentDelChars[k] });
      }
    }
    currentDelStart = null;
    currentDelLen = 0;
    currentDelChars = [];
  };

  const flushIns = () => {
    if (currentInsStart !== null && currentInsLen > 0) {
      for (let k = 0; k < currentInsLen; k++) {
        insSegs.push({ start: currentInsStart + k, length: 1, char: currentInsChars[k] });
      }
    }
    currentInsStart = null;
    currentInsLen = 0;
    currentInsChars = [];
  };

  let aIndexTracker = 0;
  let bIndexTracker = 0;
  for (const op of ops) {
    if (op.type === 'equal') {
      flushDel();
      flushIns();
      aIndexTracker++;
      bIndexTracker++;
    } else if (op.type === 'delete') {
      if (currentDelStart === null) currentDelStart = aIndexTracker;
      currentDelLen++;
      currentDelChars.push(op.char ?? '');
      aIndexTracker++;
    } else if (op.type === 'insert') {
      if (currentInsStart === null) currentInsStart = bIndexTracker;
      currentInsLen++;
      currentInsChars.push(op.char ?? '');
      bIndexTracker++;
    }
  }
  flushDel();
  flushIns();
  return { delSegs, insSegs };
}

export function diffStrings(a: string, b: string): DiffResult {
  const aChars = Array.from(a);
  const bChars = Array.from(b);
  const table = computeLcsTable(aChars, bChars);
  const ops = backtrackOps(aChars, bChars, table);
  const { delSegs, insSegs } = groupSegments(ops);


  const highlightedA: Array<{ text: string; deleted: boolean }> = [];
  const highlightedB: Array<{ text: string; inserted: boolean }> = [];


  let aPointer = 0;
  for (const seg of delSegs) {
    if (seg.start > aPointer) {
      highlightedA.push({ text: a.slice(aPointer, seg.start), deleted: false });
    }
    highlightedA.push({ text: a.substr(seg.start, seg.length), deleted: true });
    aPointer = seg.start + seg.length;
  }
  if (aPointer < a.length) {
    highlightedA.push({ text: a.slice(aPointer), deleted: false });
  }


  let bPointer = 0;
  for (const seg of insSegs) {
    if (seg.start > bPointer) {
      highlightedB.push({ text: b.slice(bPointer, seg.start), inserted: false });
    }
    highlightedB.push({ text: b.substr(seg.start, seg.length), inserted: true });
    bPointer = seg.start + seg.length;
  }
  if (bPointer < b.length) {
    highlightedB.push({ text: b.slice(bPointer), inserted: false });
  }

  return { deletions: delSegs, insertions: insSegs, highlightedA, highlightedB };
}

export function formatMs(nanos: number): string {
  return nanos.toFixed(4) + ' mS';
}


