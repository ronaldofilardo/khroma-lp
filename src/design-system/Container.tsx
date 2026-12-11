import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
}

export function Container({ children }: ContainerProps) {
  return (
    <div
      className="mx-auto w-full"
      style={{
        maxWidth: 'var(--container-max)',
        paddingInline: 'var(--space-container-x)',
      }}
    >
      {children}
    </div>
  );
}
