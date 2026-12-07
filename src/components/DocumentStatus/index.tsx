
import React from 'react';
import styles from './styles.module.css';

export type DocumentStatusType =
  | 'Draft'
  | 'Under Review'
  | 'Approved'
  | 'Archived';

interface DocumentStatusProps {
  status?: DocumentStatusType;
}

const statusStyles: Record<DocumentStatusType, string> = {
  Draft: 'draft',
  'Under Review': 'review',
  Approved: 'approved',
  Archived: 'archived',
};

export default function DocumentStatus({
  status,
}: DocumentStatusProps) {
  if (!status) return null;

  return (
    <span
      className={`${styles.badge} ${styles[statusStyles[status]]}`}
    >
      {status}
    </span>
  );
}
