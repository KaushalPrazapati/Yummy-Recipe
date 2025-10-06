
import React from 'react';

type IconProps = {
  className?: string;
};

export const PlusIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const ChefHatIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.78 4.22a.75.75 0 0 0-1.06 0L17 4.94V2.75a.75.75 0 0 0-1.5 0v3.47l-1.9-1.9a.75.75 0 0 0-1.06 0l-.72.72a.75.75 0 0 0 0 1.06l1.9 1.9H10.28l-1.9-1.9a.75.75 0 0 0-1.06 0l-.72.72a.75.75 0 0 0 0 1.06l1.9 1.9H6.75a.75.75 0 0 0 0 1.5h10.5a.75.75 0 0 0 0-1.5H12.8l1.9-1.9a.75.75 0 0 0 0-1.06l-.72-.72a.75.75 0 0 0-1.06 0l-1.9 1.9h2.22l.72-.72a.75.75 0 0 0 0-1.06l-1.9-1.9V2.75a.75.75 0 0 0-1.5 0v2.19l-.72-.72a.75.75 0 0 0-1.06 0l-2.09 2.1a3 3 0 0 0-2.12 2.12L3.06 13.5a.75.75 0 0 0 .73 1h16.42a.75.75 0 0 0 .73-1l-.34-4.83a3 3 0 0 0-2.12-2.12L18.78 4.22ZM4.89 16A1.5 1.5 0 0 0 6.38 17.5h11.24A1.5 1.5 0 0 0 19.11 16H4.89Z" />
    <path d="M6.38 19a1.5 1.5 0 0 0 1.5 1.5h8.24a1.5 1.5 0 0 0 1.5-1.5H6.38Z" />
  </svg>
);


export const ClockIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-2.438c.155-.165.29-.335.422-.512a12.01 12.01 0 0 0-11.586-8.865 11.96 11.96 0 0 0-3.355.266m-1.485.454a11.999 11.999 0 0 0 4.093 9.452 9.408 9.408 0 0 0 2.625.372M3.18 12.031a11.953 11.953 0 0 0-.266 3.355A12.01 12.01 0 0 0 8.866 22.4c.177.032.355.059.535.082m1.12-1.485A11.953 11.953 0 0 0 12.03 3.18a12.01 12.01 0 0 0-8.865 11.586c.023.177.05.355.082.535m7.818-8.865a11.963 11.963 0 0 0-3.355-.266m0 0A11.953 11.953 0 0 1 3.18 12.031" />
    </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const XCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);
