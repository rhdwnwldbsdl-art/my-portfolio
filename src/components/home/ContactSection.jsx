import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Section from '../common/Section.jsx';

/**
 * ContactSection 컴포넌트
 * Home 페이지의 Contact 섹션. 연락처/SNS/메시지 폼이 들어갈 자리.
 *
 * Example usage:
 * <ContactSection />
 */
function ContactSection() {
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
            Contact Section
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.6,
              color: 'var(--color-text-primary)',
            }}
          >
            여기는 Contact 섹션입니다. 연락처, SNS, 간단한 메시지 폼이 들어갈 예정입니다.
          </Typography>
        </CardContent>
      </Card>
    </Section>
  );
}

export default ContactSection;
