import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';
import Section from '../common/Section.jsx';

/**
 * AboutSection 컴포넌트
 * Home 페이지의 About Me 섹션. 간단한 자기소개와 '더 알아보기' 버튼을 보여준다.
 *
 * Example usage:
 * <AboutSection />
 */
function AboutSection() {
  const navigate = useNavigate();

  return (
    <Section bgColor="var(--color-bg-primary)">
      <Card
        elevation={2}
        sx={{
          width: '100%',
          textAlign: 'center',
          backgroundColor: 'var(--color-bg-primary)',
        }}
      >
        <CardContent sx={{ py: { xs: 4, md: 6 } }}>
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontWeight: 700,
              color: 'var(--color-primary-dark)',
              mb: 2,
            }}
          >
            About Me Section
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              color: 'var(--color-text-primary)',
              mb: 3,
            }}
          >
            여기는 About Me 섹션입니다. 간단한 자기소개와 &apos;더 알아보기&apos; 버튼이 들어갈 예정입니다.
          </Typography>
          <Box>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/about')}
            >
              더 알아보기
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Section>
  );
}

export default AboutSection;
