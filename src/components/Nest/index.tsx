import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

/**
 * Nested boxes for showing how concepts contain each other.
 * Each level of nesting gets the next colour, so depth is visible at a glance.
 */
export function Nest({children}: {children: ReactNode}) {
  return <div className={styles.nest}>{children}</div>;
}

type BoxProps = {
  label: string;
  note?: string;
  tags?: string[];
  depth?: number;
  row?: boolean; // lay children side by side instead of stacked
  children?: ReactNode;
};

export function Box({label, note, tags, depth = 0, row, children}: BoxProps) {
  const kids = React.Children.map(children, (child) =>
    React.isValidElement<BoxProps>(child) ? React.cloneElement(child, {depth: depth + 1}) : child,
  );
  return (
    <div className={clsx(styles.box, styles[`depth${Math.min(depth, 5)}`])}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {tags?.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>
      {note && <div className={styles.note}>{note}</div>}
      {kids && <div className={clsx(styles.children, row && styles.row)}>{kids}</div>}
    </div>
  );
}
