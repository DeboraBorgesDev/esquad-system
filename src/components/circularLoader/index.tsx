import React from 'react';
import { CircularProgress, Box } from '@mui/material';

interface CircularLoaderProps {
  color?: 'primary' | 'secondary' | 'white';
  size?: number;
  label?: string;
  marginTop?: number;
  style?: React.CSSProperties;
  className?: string;
}

const CircularLoader: React.FC<CircularLoaderProps> = ({
  color = 'primary',
  size = 40,
  marginTop = 30,
  style = {},
  className,
  label,
  ...otherProps
}) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      className={className}
    >
      <CircularProgress
        size={size}
        sx={{
          color: color === 'white' ? '#FFFFFF' : (theme) => theme.palette[color].main,
          marginTop,
          ...style,
        }}
        variant="indeterminate"
        {...otherProps}
      />
      {label && (
        <Box mt={2}>
          {label}
        </Box>
      )}
    </Box>
  );
};

export default CircularLoader;
