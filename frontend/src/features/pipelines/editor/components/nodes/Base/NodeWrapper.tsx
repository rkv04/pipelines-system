import { Paper } from "@mantine/core";

interface NodeWrapperProps {
  selected?: boolean;
  isError?: boolean;
  width?: number;
  height?: number;
  children: React.ReactNode;
}

export const NodeWrapper = ({ selected, isError, children, width = 160, height = 64 }: NodeWrapperProps) => (
  <Paper
    withBorder
    style={{
      position: 'relative',
      width,
      height,
      borderColor: isError
        ? 'var(--mantine-color-red-5)'
        : selected
          ? 'var(--mantine-color-dark-6)'
          : undefined,
      borderWidth: isError || selected ? 2 : 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    }}
  >
    {children}
  </Paper>
);