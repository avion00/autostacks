import { useEffect, useRef, useState } from 'react';

interface SandboxedContentProps {
  html: string;
  className?: string;
}

const isFullHtmlDocument = (html: string): boolean => {
  const trimmed = html.trim().toLowerCase();
  return (
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<html') ||
    /<head[\s>]/i.test(html)
  );
};

export default function SandboxedContent({ html, className }: SandboxedContentProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  const needsSandbox = isFullHtmlDocument(html);

  useEffect(() => {
    if (!needsSandbox || !iframeRef.current) return;

    const iframe = iframeRef.current;

    const updateHeight = () => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (doc?.body) {
          const newHeight = doc.body.scrollHeight + 32;
          setHeight(Math.max(newHeight, 200));
        }
      } catch (e) {
        // cross-origin safety
      }
    };

    const handleLoad = () => {
      updateHeight();
      // Observe size changes inside iframe
      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (doc?.body) {
          const observer = new ResizeObserver(updateHeight);
          observer.observe(doc.body);
          // Also handle images loading
          const images = doc.querySelectorAll('img');
          images.forEach((img) => {
            if (!img.complete) {
              img.addEventListener('load', updateHeight);
            }
          });
        }
      } catch (e) {}
    };

    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, [needsSandbox, html]);

  if (!needsSandbox) {
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <iframe
      ref={iframeRef}
      srcDoc={html}
      sandbox="allow-same-origin allow-scripts"
      style={{
        width: '100%',
        height: `${height}px`,
        border: 'none',
        overflow: 'hidden',
        display: 'block',
      }}
      title="Blog content"
      scrolling="no"
    />
  );
}
