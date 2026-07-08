import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useLocation, useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Me', path: '/about' },
  { label: 'Projects', path: '/projects' },
];

/**
 * Navbar 컴포넌트
 * 상단 고정 네비게이션 바. Home / About Me / Projects 탭을 제공한다.
 *
 * Example usage:
 * <Navbar />
 */
function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = NAV_ITEMS.some((item) => item.path === location.pathname)
    ? location.pathname
    : false;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'var(--color-primary)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'center', px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            width: '100%',
            maxWidth: 'lg',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: '#FFFFFF' }}
          >
            My Portfolio
          </Typography>
          <Tabs
            value={currentPath}
            onChange={(_, newPath) => navigate(newPath)}
            textColor="inherit"
            TabIndicatorProps={{ sx: { backgroundColor: '#FFFFFF' } }}
          >
            {NAV_ITEMS.map((item) => (
              <Tab key={item.path} label={item.label} value={item.path} sx={{ color: '#FFFFFF' }} />
            ))}
          </Tabs>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
