import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const Dashboard = () => {
    return (
        <Paper sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>
                Selamat Datang di Aplikasi Penjualan
            </Typography>
            <Typography variant="body1">
                Gunakan menu navigasi di atas untuk mengelola data pelanggan, barang, dan transaksi penjualan.
            </Typography>
            <Box sx={{ mt: 3 }}>
                <Typography variant="h6">Fitur Utama:</Typography>
                <ul>
                    <li>Manajemen Master Data Pelanggan</li>
                    <li>Manajemen Master Data Barang</li>
                    <li>Manajemen Transaksi Penjualan (Create, Read, Update, Delete)</li>
                </ul>
            </Box>
        </Paper>
    );
};

export default Dashboard;