import { useEffect, useRef } from 'react';
import type { Block } from '../types';

interface Props {
  blocks: Block[];
  towerRows: number;
  selectedBlockId: string | null;
  onBlockClick: (block: Block) => void;
  onAnimationEnd: (blockId: string) => void;
  shaking: boolean;
  falling: boolean;
}

export default function JengaTower({
  blocks,
  towerRows,
  selectedBlockId,
  onBlockClick,
  onAnimationEnd,
  shaking,
  falling,
}: Props) {
  const towerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shaking && towerRef.current) {
      towerRef.current.classList.add('tower-shake');
      const t = setTimeout(() => towerRef.current?.classList.remove('tower-shake'), 600);
      return () => clearTimeout(t);
    }
  }, [shaking]);

  // Build rows top → bottom for DOM (top row renders first visually)
  const rows: Block[][] = [];
  for (let r = towerRows - 1; r >= 0; r--) {
    rows.push(
      blocks
        .filter(b => b.row === r)
        .sort((a, b) => a.position - b.position)
    );
  }

  return (
    <div className="tower-wrapper">
      <div className={`tower ${falling ? 'tower-fall' : ''}`} ref={towerRef}>
        {rows.map((rowBlocks, idx) => {
          const rowNum = towerRows - 1 - idx;
          const isAlternate = rowNum % 2 === 0;
          return (
            <div
              key={rowNum}
              className={`tower-row ${isAlternate ? 'row-alt' : 'row-norm'}`}
            >
              {rowBlocks.map(block => (
                <BlockCell
                  key={block.id}
                  block={block}
                  isSelected={selectedBlockId === block.id}
                  onClick={onBlockClick}
                  onAnimationEnd={onAnimationEnd}
                />
              ))}
            </div>
          );
        })}
      </div>
      <div className="tower-base">
        <div className="tower-base-inner" />
      </div>
    </div>
  );
}

interface BlockCellProps {
  block: Block;
  isSelected: boolean;
  onClick: (block: Block) => void;
  onAnimationEnd: (blockId: string) => void;
}

function BlockCell({ block, isSelected, onClick, onAnimationEnd }: BlockCellProps) {
  const handleClick = () => {
    if (!block.removed && !block.animatingOut) onClick(block);
  };

  const handleAnimEnd = () => {
    if (block.animatingOut) onAnimationEnd(block.id);
  };

  if (block.removed) {
    return <div className="block block-removed" aria-hidden="true" />;
  }

  return (
    <button
      className={[
        'block',
        'block-active',
        isSelected ? 'block-selected' : '',
        block.animatingOut ? 'block-exit' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={handleClick}
      onAnimationEnd={handleAnimEnd}
      title="Click to answer a question"
      aria-label={`Block at row ${block.row + 1}, position ${block.position + 1}`}
    >
      <span className="block-label">{block.row + 1}</span>
    </button>
  );
}
