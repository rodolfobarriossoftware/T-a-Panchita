/*
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge from '@mui/material/Badge';
import SettingsIcon from '@mui/icons-material/Settings';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hook/useCart';

const navItems = [
  { name: 'Menu', link: '/menu' },
  { name: 'Platillos', link: '/producto' },
  { name: 'Combos', link: '/combo' },
  { name: 'Procesos Preparación de Platillos', link: '/procesoPreparacion' },
  { name: 'Vista del Cliente', link: '/vistaFactura' },
  { name: 'Vista del Repartidor', link: '/vistaRepartidor' },
];

const maintenanceItems = [
  { name: 'Configuración de Combos', link: '/combo-table/' },
  { name: 'Configuración de Productos', link: '/producto-table/' },
  { name: 'Configuración de Procesos de Preparación', link: '/proceso-table/' },
  { name: 'Configuración de Menú', link: '/menu-table/' },
];

const ResponsiveAppBar = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElConfig, setAnchorElConfig] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const { cart, getCountItems } = useCart();
  //const { user,  decodeToken, autorize } = useContext(UserContext);
  const navigate = useNavigate();

  // Handlers para menús
  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenConfigMenu = (event) => setAnchorElConfig(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);

  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseConfigMenu = () => setAnchorElConfig(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleNavClick = (link) => {
    navigate(link);
    handleCloseNavMenu();
  };

  const handleConfigClick = (link) => {
    navigate(link);
    handleCloseConfigMenu();
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#2E3B55' }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            size="large"
            aria-label="menu"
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
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
          >
            {navItems.map(({ name, link }) => (
              <MenuItem key={name} onClick={() => handleNavClick(link)}>
                <Typography textAlign="center">{name}</Typography>
              </MenuItem>
            ))}
            <MenuItem onClick={handleOpenConfigMenu}>
              <Typography textAlign="center">Configuraciones</Typography>
            </MenuItem>
          </Menu>
          <Menu
            id="config-menu"
            anchorEl={anchorElConfig}
            open={Boolean(anchorElConfig)}
            onClose={handleCloseConfigMenu}
          >
            {maintenanceItems.map(({ name, link }) => (
              <MenuItem key={name} onClick={() => handleConfigClick(link)}>
                <Typography textAlign="center">{name}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Typography
          variant="h6"
          component="a"
          href="/"
          sx={{
            color: 'white',
            textDecoration: 'none',
            flexGrow: 1,
          }}
        >
          TIA PANCHITA
        </Typography>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1 }}>
          {navItems.map(({ name, link }) => (
            <Button
              key={name}
              onClick={() => handleNavClick(link)}
              sx={{
                color: 'white',
                fontWeight: 'bold',
                textTransform: 'capitalize',
              }}
            >
              {name}
            </Button>
          ))}
          <Button
            onClick={handleOpenConfigMenu}
            startIcon={<SettingsIcon />}
            sx={{
              color: 'white',
              fontWeight: 'bold',
              textTransform: 'capitalize',
            }}
          >
            Configuraciones
          </Button>
          <Menu
            id="config-menu-desktop"
            anchorEl={anchorElConfig}
            open={Boolean(anchorElConfig)}
            onClose={handleCloseConfigMenu}
          >
            {maintenanceItems.map(({ name, link }) => (
              <MenuItem key={name} onClick={() => handleConfigClick(link)}>
                <Typography textAlign="center">{name}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            size="large"
            aria-label={`Carrito con ${getCountItems()} items`}
            color="inherit"
            component="a"
            href="/cart"
          >
            <Badge badgeContent={getCountItems()} color="error">
            <ShoppingCartIcon />
            </Badge>

          </IconButton>
        </Box>

        <Tooltip title="Open settings">
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
            <Avatar alt="User" />
          </IconButton>
        </Tooltip>
        <Menu
          id="menu-user"
          anchorEl={anchorElUser}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
        >
          <MenuItem onClick={() => navigate('/profile')}>Profile</MenuItem>
          <MenuItem onClick={() => navigate('/logout')}>Logout</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default ResponsiveAppBar;
*/

//Nuevo Header

import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import { Button, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreIcon from "@mui/icons-material/MoreVert";
import Tooltip from "@mui/material/Tooltip";
import { useCart } from "../../hook/useCart";

export default function Header() {
  const { cart, getCountItems } = useCart();

  const [anchorElUser, setAnchorEl] = React.useState(null);
  const [mobileOpcionesAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
  const [anchorElPrincipal, setAnchorElPrincipal] = React.useState(null);

  const isMobileOpcionesMenuOpen = Boolean(mobileOpcionesAnchorEl);

  // const handleUserMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleUserMenuClose = () => {
    setAnchorEl(null);
    handleOpcionesMenuClose();
  };

  const handleOpenPrincipalMenu = (event) => setAnchorElPrincipal(event.currentTarget);
  const handleClosePrincipalMenu = () => setAnchorElPrincipal(null);

  const handleOpcionesMenuOpen = (event) => setMobileMoreAnchorEl(event.currentTarget);
  const handleOpcionesMenuClose = () => setMobileMoreAnchorEl(null);

  const userItems = [
    { name: "Login", link: "/user/login" },
    { name: "Registrarse", link: "/user/create" },
    { name: "Logout", link: "/user/logout" },
  ];

  const navItems = [
    { name: "Menú", link: "/menu" },
    { name: "Platillos", link: "/producto" },
    { name: "Combos", link: "/combo" },
    { name: "Procesos de Preparación", link: "/procesoPreparacion" },
    { name: "Historial de Pedidos", link: "/vistaFactura" },
    { name: 'Administracion de Pedidos', link: '/vistaRepartidor' },
    { name: "Administracion de Cocina", link: "/vistaAdmin" },
    { name: "Historial de Cocina", link: "/vistaCocina" },
    { name: 'Reportes sobre Ventas', link: '/reporte/' },
  ];

  const maintenanceItems = [
    { name: 'Configuración de Combos', link: '/combo-table/' },
    { name: 'Configuración de Productos', link: '/producto-table/' },
    { name: 'Configuración de Procesos de Preparación', link: '/proceso-table/' },
    { name: 'Configuración de Menú', link: '/menu-table/' },
    
  ];

  const menuPrincipal = (
    <Box sx={{ display: { xs: "none", sm: "block" } }}>
      {navItems &&
        navItems.map((item, index) => {
          return (
            <Button
              key={index}
              component={Link}
              to={item.link}
              color="#ffff"
            >
              <Typography textAlign="center">{item.name}</Typography>
            </Button>
          );
        })}
    </Box>
  );

  const menuPrincipalMobile = maintenanceItems.map((page, index) => (
    <MenuItem key={index} component={Link} to={page.link}>
      <Typography sx={{ textAlign: "center" }}>{page.name}</Typography>
    </MenuItem>
  ));

  const menuOpcionesMobile = (
    <Menu
      anchorEl={mobileOpcionesAnchorEl}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileOpcionesMenuOpen}
      onClose={handleOpcionesMenuClose}
    >
      <MenuItem>
        <IconButton size="large" color="inherit">
          <Badge badgeContent={getCountItems(cart)} color="primary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
        <p>Compras</p>
      </MenuItem>
      <MenuItem>
        <IconButton size="large" color="inherit">
          <Badge badgeContent={17} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <p>Notificaciones</p>
      </MenuItem>
    </Menu>
  );

  const userMenu = (
    <Menu
      sx={{ mt: "45px" }}
      anchorEl={anchorElUser}
      open={Boolean(anchorElUser)}
      onClose={handleUserMenuClose}
    >
      {userItems.map((item, index) => (
        <MenuItem key={index} component={Link} to={item.link}>
          {item.name}
        </MenuItem>
      ))}
    </Menu>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static"
        sx={{ backgroundColor: "#33605a", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)" }}>
        <Toolbar>
          <IconButton
            size="large"
            color="inherit"
            sx={{ mr: 2 }}
            onClick={handleOpenPrincipalMenu}
          >
            <SettingsApplicationsIcon />
          </IconButton>
          <Menu
            anchorEl={anchorElPrincipal}
            open={Boolean(anchorElPrincipal)}
            onClose={handleClosePrincipalMenu}
          >
            {menuPrincipalMobile}
          </Menu>
          <Tooltip title="Inicio">
            <IconButton color="inherit" component="a" href="/">
              <RestaurantMenuIcon />
            </IconButton>
          </Tooltip>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, textAlign: "center", fontWeight: "bold", color: "#fff" }}
          >
            {menuPrincipal}
          </Typography>
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <IconButton size="large" color="inherit" component={Link} to="/rental/crear/">
              <Badge badgeContent={getCountItems(cart)} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            <IconButton size="large" color="inherit">
              <Badge badgeContent={17} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            {userMenu}
          </Box>

          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton size="large" color="inherit" onClick={handleOpcionesMenuOpen}>
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      {menuOpcionesMobile}
    </Box>
  );
}
