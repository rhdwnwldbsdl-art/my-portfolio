import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Section from '../common/Section.jsx';

/**
 * HeroSection 컴포넌트
 * Home 페이지 최상단 히어로 섹션. 메인 비주얼/이름/소개가 들어갈 자리.
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection() {
  return (
    <Section bgColor="var(--color-bg-secondary)">
      <Box sx={{ textAlign: 'center', width: '100%' }}>
        <Typography
          variant="h3"
          sx={{
            fontSize: { xs: '2rem', md: '3rem' },
            fontWeight: 700,
            color: 'var(--color-primary-dark)',
            mb: 2,
          }}
        >
          Hero Section
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: '1rem', md: '1.2rem' },
            lineHeight: 1.6,
            color: 'var(--color-text-primary)',
          }}
        >
          여기는 Hero 섹션입니다. 메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다.
        </Typography>
      </Box>
    </Section>
  );
}

export default HeroSection;
