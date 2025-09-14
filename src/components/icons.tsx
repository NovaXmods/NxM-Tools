import React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M19 13a6.97 6.97 0 0 1-2.93-14.25" />
      <path d="M9 21H3v-6" />
      <path d="M5 11a6.97 6.97 0 0 1 2.93 14.25" />
    </svg>
  );
}
