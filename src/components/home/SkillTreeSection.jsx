import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Section from '../common/Section.jsx';

/**
 * SkillTreeSection 컴포넌트
 * Home 페이지의 Skill Tree 섹션. 기술 스택을 트리/프로그레스바로 보여줄 자리.
 *
 * Example usage:
 * <SkillTreeSection />
 */
function SkillTreeSection() {
  return (
    <Section bgColor="var(--color-bg-secondary)">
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
            Skill Tree Section
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              color: 'var(--color-text-primary)',
            }}
          >
            여기는 Skill Tree 섹션입니다. 기술 스택을 트리나 프로그레스바로 시각화할 예정입니다.
          </Typography>
        </CardContent>
      </Card>
    </Section>
  );
}

export default SkillTreeSection;
