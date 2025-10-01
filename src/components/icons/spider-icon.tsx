import type { SVGProps } from 'react';

export function SpiderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2v6" />
      <path d="M12 16v6" />
      <path d="M12 12c-4 0-8 3-8 5s4 5 8 5 8-3 8-5-4-5-8-5Z" />
      <path d="M6 3l-2 2" />
      <path d="M18 3l2 2" />
      <path d="M4 11l-2 2" />
      <path d="M20 11l2 2" />
      <path d="M3 21l2-2" />
      <path d="M21 21l-2-2" />
    </svg>
  );
}
