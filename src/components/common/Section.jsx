import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

/**
 * Section 컴포넌트
 * Home 페이지의 각 섹션을 감싸는 공통 레이아웃. 배경색을 지정하고
 * 콘텐츠를 화면 크기에 관계없이 중앙 정렬한다.
 *
 * @param {string} bgColor - 섹션 배경색으로 사용할 CSS 변수 [Optional, 기본값: var(--color-bg-primary)]
 * @param {node} children - 섹션 내부에 표시할 콘텐츠 [Required]
 *
 * Example usage:
 * <Section bgColor="var(--color-bg-secondary)">...</Section>
 */
function Section({ bgColor = 'var(--color-bg-primary)', children }) {
  return (
    <Box
      component="section"
      sx={{
        width: '100%',
        backgroundColor: bgColor,
        display: 'flex',
        justifyContent: 'center',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center' }}>
        {children}
      </Container>
    </Box>
  );
}

export default Section;
