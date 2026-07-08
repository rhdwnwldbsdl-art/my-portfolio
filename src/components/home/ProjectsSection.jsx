import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useNavigate } from 'react-router-dom';
import Section from '../common/Section.jsx';

const PLACEHOLDER_THUMBNAILS = [1, 2, 3, 4];

/**
 * ProjectsSection 컴포넌트
 * Home 페이지의 Projects 섹션. 대표작 썸네일과 '더 보기' 버튼을 보여준다.
 *
 * Example usage:
 * <ProjectsSection />
 */
function ProjectsSection() {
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
            Projects Section
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              color: 'var(--color-text-primary)',
              mb: 3,
            }}
          >
            여기는 Projects 섹션입니다. 대표작 썸네일 3~4개와 &apos;더 보기&apos; 버튼이 들어갈 예정입니다.
          </Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {PLACEHOLDER_THUMBNAILS.map((num) => (
              <Grid key={num} size={{ xs: 6, md: 3 }}>
                <Box
                  sx={{
                    aspectRatio: '1 / 1',
                    borderRadius: 1,
                    backgroundColor: 'var(--color-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Thumbnail {num}
                </Box>
              </Grid>
            ))}
          </Grid>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/projects')}
          >
            더 보기
          </Button>
        </CardContent>
      </Card>
    </Section>
  );
}

export default ProjectsSection;
