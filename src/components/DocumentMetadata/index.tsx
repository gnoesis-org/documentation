
import React from 'react';
import styles from './styles.module.css';

export type DocumentStatus =
  | 'Draft'
  | 'Under Review'
  | 'Approved'
  | 'Archived';

export interface DocumentLink {
  label: string;
  url: string;
}

export interface DocumentFrontMatter {
  status?: DocumentStatus;

  created?: string | Date;
  last_updated?: string | Date;

  authors?: string[];
  editors?: string[];
  version?: string;

  // Governance and policy documents
  approved_by?: string[];
  approval_date?: string | Date;
  effective_date?: string | Date;
  review_date?: string | Date;

  // Meeting notes
  meeting_date?: string | Date;
  attendees?: string[];

  // Technical documentation
  maintainers?: string[];
  related_documents?: string[];

  // Proposals
  proposed_by?: string[];
  decision_date?: string | Date;

  // Additional resources and external links
  links?: DocumentLink[];
}

interface DocumentMetadataProps {
  metadata: DocumentFrontMatter;
}

const statusStyles: Record<DocumentStatus, string> = {
  Draft: 'draft',
  'Under Review': 'review',
  Approved: 'approved',
  Archived: 'archived',
};

function formatDate(value?: string | Date): string | undefined {
  if (!value) return undefined;

  // Handle dates already parsed by Docusaurus
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return undefined;

    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(value);
  }

  // Handle YAML date strings
  const dateString = String(value);

  // Avoid appending a time to an existing ISO datetime
  const parsed = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(dateString)
      ? `${dateString}T12:00:00Z`
      : dateString,
  );

  if (Number.isNaN(parsed.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

function MetadataItem({
  label,
  value,
}: {
  label: string;
  value?: string | string[] | Date;
}) {
  if (
    value === undefined ||
    value === null ||
    value === '' ||
    (Array.isArray(value) && value.length === 0)
  ) {
    return null;
  }

  const displayValue = value instanceof Date
    ? formatDate(value)
    : Array.isArray(value)
      ? value.join(', ')
      : value;

  if (!displayValue) return null;

  return (
    <div className={styles.item}>
      <span className={styles.label}>{label}</span>
      <span>{displayValue}</span>
    </div>
  );
}

export default function DocumentMetadata({
  metadata,
}: DocumentMetadataProps) {
  const {
    status,
    created,
    last_updated,
    authors,
    editors,
    version,
    approved_by,
    approval_date,
    effective_date,
    review_date,
    meeting_date,
    attendees,
    maintainers,
    related_documents,
    proposed_by,
    decision_date,
    links,
  } = metadata;

  const hasMetadata = Object.values(metadata).some(
    (value) =>
      value !== undefined &&
      value !== null &&
      value !== '' &&
      (!Array.isArray(value) || value.length > 0),
  );

  if (!hasMetadata) return null;

  return (
    <div className={styles.metadata}>
      {status && (
        <div className={styles.status}>
          <span
            className={`${styles.badge} ${styles[statusStyles[status]]
              }`}
          >
            {status}
          </span>
        </div>
      )}

      <div className={styles.details}>
        <MetadataItem
          label={authors && authors.length > 1 ? 'Authors' : 'Author'}
          value={authors}
        />

        <MetadataItem
          label={editors && editors.length > 1 ? 'Editors' : 'Editor'}
          value={editors}
        />

        <MetadataItem label="Created" value={formatDate(created)} />
        <MetadataItem
          label="Last updated"
          value={formatDate(last_updated)}
        />
        <MetadataItem label="Version" value={version} />

        <MetadataItem label="Approved by" value={approved_by} />
        <MetadataItem
          label="Approval date"
          value={formatDate(approval_date)}
        />
        <MetadataItem
          label="Effective date"
          value={formatDate(effective_date)}
        />
        <MetadataItem
          label="Next review"
          value={formatDate(review_date)}
        />

        <MetadataItem
          label="Meeting date"
          value={formatDate(meeting_date)}
        />
        <MetadataItem label="Attendees" value={attendees} />

        <MetadataItem label="Maintainers" value={maintainers} />
        <MetadataItem label="Proposed by" value={proposed_by} />
        <MetadataItem
          label="Decision date"
          value={formatDate(decision_date)}
        />
      </div>

      {related_documents && related_documents.length > 0 && (
        <div className={styles.related}>
          <span className={styles.label}>Related documents</span>
          <ul>
            {related_documents.map((document) => (
              <li key={document}>
                <a href={document}>{document}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {links && links.length > 0 && (
        <div className={styles.related}>
          <span className={styles.label}>Links and resources</span>
          <ul>
            {links.map((link) => (
              <li key={`${link.label}-${link.url}`}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
