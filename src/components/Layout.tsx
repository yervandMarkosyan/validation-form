import { Box, Avatar, List, ListItemButton, ListItemText } from '@mui/material';
import logo from '../assets/logo2.png';
import PersonIcon from '@mui/icons-material/Person';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { grey } from '@mui/material/colors';
import { Outlet, Link } from 'react-router-dom';
import type React from 'react';
import { getRandomAvatar } from '../components/Table'; 

const sidebarWidth = 260;

const Layout: React.FC = () => {
    return (
        // Fullscreen black background
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'black',
                px: 2,
                py: 0,
                boxSizing: 'border-box',
                overflowY: 'auto',
            }}
        >
            {/* White layout box */}
            <Box
                sx={{
                    width: '100%',
                    minHeight: '100%',
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                }}
            >
                {/* Fixed header section */}
                <Box sx={{
                    display: 'flex',
                    height: '64px',
                    flexShrink: 0,
                }}>
                    {/* Sidebar column */}
                    <Box
                        sx={{
                            width: sidebarWidth,
                            borderRight: '1px dashed #bbb',
                            display: 'flex',
                            alignItems: 'center',

                        }}
                    >
                        <Link to="/" style={{ textDecoration: 'none' }}>
                            <Box
                                component="img"
                                src={logo}
                                alt="Logo"
                                sx={{ width: 100, height: 'auto', ml: 2 }}
                            />
                        </Link>
                    </Box>

                    {/* Avatar column */}
                    <Box
                        sx={{
                            flexGrow: 1,
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            px: 4,
                        }}
                    >
                        <Avatar src={getRandomAvatar()}/>
                    </Box>
                </Box>

                {/* Bottom row: Main content */}
                <Box
                    sx={{
                        display: 'flex',
                        flexGrow: 1,
                        minHeight: 'calc(100vh - 64px - 48px)'
                    }}
                >
                    {/* Sidebar navigation */}
                    <Box
                        sx={{
                            width: sidebarWidth,
                            borderRight: '1px dashed #bbb',
                            py: 3,
                            color: 'gray',
                        }}
                    >
                        <List>
                            <ListItemButton component={Link} to="/list" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <PersonIcon sx={{ color: 'gray', backgroundColor: grey[200], borderRadius: 1, fontSize: 30 }} />
                                <ListItemText primary="Colaboradores" />
                                <ChevronRightIcon sx={{ marginLeft: 'auto' }} />
                            </ListItemButton>
                        </List>
                    </Box>

                    {/* Main content area */}
                    <Box
                        component="main"
                        sx={{
                            flexGrow: 1,
                            mt: 5,
                            py: 3,
                        }}
                    >

                        <Outlet />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
export default Layout;