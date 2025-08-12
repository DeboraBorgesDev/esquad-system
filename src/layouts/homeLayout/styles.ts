// styles.ts
import { styled } from "@mui/material/styles";

export const Root = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
});

export const Loader = styled('div')({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
});

export const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  minHeight: 'calc(100vh - 100px)',
  [theme.breakpoints.down('md')]: {
    paddingLeft: '60px',
  },
  [theme.breakpoints.up('md')]: {
    paddingLeft: '240px',
  },
  marginTop: theme.spacing(8),
}));

export const Content = styled('div')(({ theme }) => ({
  display: 'flex',
  flex: 1,
  padding: theme.spacing(3),
  paddingBottom: '60px',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
  },
  [theme.breakpoints.down('xs')]: {
    padding: theme.spacing(1),
    paddingBottom: '80px',
  },
}));

export const LoaderContainer = styled('div')({
  width: '100%',
});
