import { createTheme } from '@mui/material/styles';

/**
 * 컬러 팔레트 디자인 시스템1.md 의 라이트 모드 색상을 사용하는 MUI 테마.
 * MUI는 ripple/hover 등 내부 상태 색상을 계산할 때 alpha()/decomposeColor()로
 * palette 값을 직접 파싱하므로 var(--color-*) 문자열을 넣으면 파싱에 실패해
 * "Minified MUI error #9"와 함께 렌더링이 통째로 중단된다(빈 화면 원인).
 * 그래서 palette 값은 실제 hex로 고정하고, index.css 의 CSS 변수는
 * MUI 색상 계산을 거치지 않는 일반 sx 배경색/텍스트색 용도로만 사용한다.
 */
const theme = createTheme({
  palette: {
    primary: {
      main: '#EC5C8D',
      light: '#F49CBC',
      dark: '#D6316E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FBD9E5',
      light: '#FBD9E5',
      dark: '#D6316E',
      contrastText: '#333333',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#333333',
      secondary: '#7A8AA0',
      disabled: '#A8AFBD',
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
