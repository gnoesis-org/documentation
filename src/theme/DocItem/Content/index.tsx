
import React from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import type { Props } from '@theme/DocItem/Content';

import DocumentMetadata, {
  type DocumentFrontMatter,
} from '@site/src/components/DocumentMetadata';

export default function DocItemContent({ children }: Props) {
  const { metadata, frontMatter } = useDoc();

  const documentMetadata =
    frontMatter as DocumentFrontMatter & {
      hide_title?: boolean;
    };

  return (
    <div className="markdown">
      {!documentMetadata.hide_title && (
        <header>
          <Heading as="h1">{metadata.title}</Heading>
        </header>
      )}

      <DocumentMetadata metadata={documentMetadata} />

      <MDXContent>{children}</MDXContent>
    </div>
  );
}
