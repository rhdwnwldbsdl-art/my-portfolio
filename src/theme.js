import { createTheme } from '@mui/material/styles';

/**
 * 컬러 팔레트 디자인 시스템1.md 의 CSS 변수를 그대로 참조하는 MUI 테마.
 * palette 값에 var(--color-*) 를 직접 연결해 index.css 의 :root / 다크모드
 * 변수가 바뀌면 테마도 자동으로 함께 반영된다.
 */
const theme = createTheme({
  palette: {
    primary: {
      main: 'var(--color-primary)',
      light: 'var(--color-primary-light)',
      dark: 'var(--color-primary-dark)',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: 'var(--color-secondary)',
      light: 'var(--color-secondary)',
      dark: 'var(--color-primary-dark)',
      contrastText: 'var(--color-text-primary)',
    },
    background: {
      default: 'var(--color-bg-primary)',
      paper: 'var(--color-bg-primary)',
    },
    text: {
      primary: 'var(--color-text-primary)',
      secondary: 'var(--color-text-secondary)',
      disabled: 'var(--color-text-muted)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.125rem',
      fontWeight: 500,
    },
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: 'var(--color-button-primary)',
          '&:hover': {
            backgroundColor: 'var(--color-button-hover)',
          },
        },
      },
    },
  },
});

export default theme;
