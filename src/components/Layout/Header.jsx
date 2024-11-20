import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';
import AdbIcon from '@mui/icons-material/Adb';
import SettingsIcon from '@mui/icons-material/Settings';
import { useNavigate } from 'react-router-dom';

const navItems = [
  { name: 'Menu', link: '/menu' },
  { name: 'Platillos', link: '/producto' },
  { name: 'Combos', link: '/combo' },
  { name: 'Procesos Preparacion de Platillos', link: '/procesoPreparacion' },
  { name: 'Vista del Cliente', link: '/vistaFactura' },
  { name: 'Vista del Repartidor', link: '/vistaRepartidor' },
];

const maintenanceItems = [
  { name: 'Configuracion de Combos', link: '/combo-table/' },
  { name: 'Configuracion de Productos', link: '/producto-table/' },
  { name: 'Configuracion de Procesos de Preparacion', link: '/proceso-table/' },
  { name: 'Configuracion de Menu', link: '/menu-table/' },
];

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorElMaintenance, setAnchorElMaintenance] = React.useState(null);
  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenMaintenanceMenu = (event) => {
    setAnchorElMaintenance(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCloseMaintenanceMenu = () => {
    setAnchorElMaintenance(null);
  };

  const handleNavClick = (link) => {
    navigate(link);
    handleCloseNavMenu();
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#2E3B55' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'white' }} />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'white',
              textDecoration: 'none',
            }}
          >
            TIA PANCHITA
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {navItems.map(({ name, link }) => (
                <MenuItem key={name} onClick={() => handleNavClick(link)}>
                  <Typography textAlign="center">{name}</Typography>
                </MenuItem>
              ))}
              <MenuItem onClick={handleOpenMaintenanceMenu}>
                <Typography textAlign="center">Mantenimientos</Typography>
              </MenuItem>
              <Menu
                anchorEl={anchorElMaintenance}
                open={Boolean(anchorElMaintenance)}
                onClose={handleCloseMaintenanceMenu}
              >
                {maintenanceItems.map(({ name, link }) => (
                  <MenuItem key={name} onClick={() => handleNavClick(link)}>
                    <Typography textAlign="center">{name}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Menu>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
            {navItems.map(({ name, link }) => (
              <Button
                key={name}
                onClick={() => handleNavClick(link)}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  textTransform: 'capitalize',
                  fontWeight: 'bold',
                  mx: 1,
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                {name}
              </Button>
            ))}
            <Button
              onClick={handleOpenMaintenanceMenu}
              startIcon={<SettingsIcon />}
              sx={{
                my: 2,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                textTransform: 'capitalize',
                fontWeight: 'bold',
                mx: 1,
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              Mantenimientos
            </Button>
            <Menu
              anchorEl={anchorElMaintenance}
              open={Boolean(anchorElMaintenance)}
              onClose={handleCloseMaintenanceMenu}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            >
              {maintenanceItems.map(({ name, link }) => (
                <MenuItem key={name} onClick={() => handleNavClick(link)}>
                  <Typography textAlign="center" sx={{ color: '#3c2e55', fontWeight: '500' }}>
                    {name}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;