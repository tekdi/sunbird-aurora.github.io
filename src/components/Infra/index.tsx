import React from 'react';
import styles from './styles.module.css';

/** A row of summary tiles: a big value with a label underneath. */
export function StatGrid({items}: {items: {value: string; label: string}[]}) {
  return (
    <div className={styles.statGrid}>
      {items.map((item) => (
        <div key={item.label} className={styles.stat}>
          <div className={styles.statValue}>{item.value}</div>
          <div className={styles.statLabel}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

type Server = {
  icon: string;
  name: string;
  role: string;
  count: number;
  specs: {label: string; value: string}[];
};

/** One card per server type, with its count and specifications. */
export function ServerCards({servers}: {servers: Server[]}) {
  return (
    <div className={styles.cardGrid}>
      {servers.map((s) => (
        <div key={s.name} className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon} aria-hidden="true">{s.icon}</span>
            <span className={styles.cardCount}>× {s.count}</span>
          </div>
          <div className={styles.cardTitle}>{s.name}</div>
          <div className={styles.cardRole}>{s.role}</div>
          <dl className={styles.specs}>
            {s.specs.map((spec) => (
              <div key={spec.label} className={styles.specRow}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

/** Numbered steps, in the style of a stepper. */
export function Steps({steps}: {steps: {title: string; text: string}[]}) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.stepNumber}>{i + 1}</span>
          <div>
            <div className={styles.stepTitle}>{step.title}</div>
            <div className={styles.stepText}>{step.text}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
