import Box from '@mui/material/Box';
import HeroSection from '../components/home/HeroSection.jsx';
import AboutSection from '../components/home/AboutSection.jsx';
import SkillTreeSection from '../components/home/SkillTreeSection.jsx';
import ProjectsSection from '../components/home/ProjectsSection.jsx';
import ContactSection from '../components/home/ContactSection.jsx';

/**
 * Home 페이지
 * Hero / About Me / Skill Tree / Projects / Contact 5개 섹션으로 구성된 랜딩 페이지.
 *
 * Example usage:
 * <Route path="/" element={<Home />} />
 */
function Home() {
  return (
    <Box sx={{ width: '100%' }}>
      <HeroSection />
      <AboutSection />
      <SkillTreeSection />
      <ProjectsSection />
      <ContactSection />
    </Box>
  );
}

export default Home;
