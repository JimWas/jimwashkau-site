import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import writing from './data/writing.json';
import { renderWritingPage, writingJsonLd, type WritingContent } from './data/writingPage';

const content = writing as WritingContent;

export default function Writing() {
  useEffect(() => {
    const id = 'writing-jsonld';
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement('script');
      tag.id = id;
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.text = writingJsonLd(content);
    return () => tag?.remove();
  }, []);

  return (
    <>
      <Analytics />
      <div dangerouslySetInnerHTML={{ __html: renderWritingPage(content) }} />
    </>
  );
}
