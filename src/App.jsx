import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { AppBar, Box, Container, CssBaseline, Tab, Tabs, Toolbar, Typography } from '@mui/material';
import Dashboard from './components/Dashboard';
import PelangganList from './components/PelangganList';
import PelangganForm from './components/PelangganForm';
import BarangList from './components/BarangList';
import BarangForm from './components/BarangForm';
import PenjualanList from './components/PenjualanList';
import PenjualanForm from './components/PenjualanForm';
import PenjualanDetail from './components/PenjualanDetail';

function NavigationTabs() {
    const location = useLocation();
    const [value, setValue] = useState('/'); 

    useEffect(() => {
        if (location.pathname.startsWith('/pelanggan')) {
            setValue('/pelanggan');
        } else if (location.pathname.startsWith('/barang')) {
            setValue('/barang');
        } else if (location.pathname.startsWith('/penjualan')) {
            setValue('/penjualan');
        } else if (location.pathname === '/') {
            setValue('/');
        }
    }, [location.pathname]);

    return (
        <Tabs value={value} textColor="inherit" indicatorColor="secondary">
            <Tab label="Home" value="/" component={Link} to="/" />
            <Tab label="Pelanggan" value="/pelanggan" component={Link} to="/pelanggan" />
            <Tab label="Barang" value="/barang" component={Link} to="/barang" />
            <Tab label="Penjualan" value="/penjualan" component={Link} to="/penjualan" />
        </Tabs>
    );
}

function App() {
    return (
        <Router>
            <CssBaseline />
            <AppBar position="static">
                <Container maxWidth="lg">
                    <Toolbar disableGutters>
                        <Typography
                            variant="h6"
                            noWrap
                            component={Link}
                            to="/"
                            sx={{
                                mr: 2,
                                flexGrow: 1,
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                letterSpacing: '.1rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            APLIKASI PENJUALAN
                        </Typography>
                        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                            <NavigationTabs />
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
          
            <Container component="main" maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Routes>
                    <Route path="/" element={<Dashboard />} />

                    <Route path="/pelanggan" element={<PelangganList />} />
                    <Route path="/pelanggan/baru" element={<PelangganForm />} />
                    <Route path="/pelanggan/edit/:id" element={<PelangganForm />} />

                    <Route path="/barang" element={<BarangList />} />
                    <Route path="/barang/baru" element={<BarangForm />} />
                    <Route path="/barang/edit/:id" element={<BarangForm />} />
                    
                    <Route path="/penjualan" element={<PenjualanList />} />
                    <Route path="/penjualan/baru" element={<PenjualanForm />} />
                    <Route path="/penjualan/edit/:id" element={<PenjualanForm />} />
                    <Route path="/penjualan/detail/:id" element={<PenjualanDetail />} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Container>
        </Router>
    );
}

export default App;