import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import penjualanService from '../services/penjualanService';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Button, Typography, Box, CircularProgress, Alert
} from '@mui/material';

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
};

const PenjualanList = () => {
    const [penjualan, setPenjualan] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        penjualanService.getAll()
            .then(response => {
                setPenjualan(response.data);
            })
            .catch(error => {
                console.error("Error fetching sales data!", error);
                setError("Gagal memuat data penjualan.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []); 

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            penjualanService.remove(id)
                .then(() => {
                    setPenjualan(penjualan.filter(p => p.id !== id));
                })
                .catch(error => {
                    console.error("Error deleting sale!", error);
                    setError("Gagal menghapus transaksi.");
                });
        }
    };

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    if (error && !loading) { 
        return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
    }

    return (
        <Paper sx={{ p: 2, overflow: 'hidden' }}> 
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" component="h2">
                    Riwayat Transaksi Penjualan
                </Typography>
                <Button component={RouterLink} to="/penjualan/baru" variant="contained" color="primary">
                    Buat Transaksi Baru
                </Button>
            </Box>
            <TableContainer> 
                <Table sx={{ minWidth: 650 }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>ID Nota</b></TableCell>
                            <TableCell><b>Tanggal</b></TableCell>
                            <TableCell><b>Nama Pelanggan</b></TableCell>
                            <TableCell><b>Subtotal</b></TableCell>
                            <TableCell align="center"><b>Aksi</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {penjualan.length === 0 && !loading ? (
                             <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Belum ada data transaksi penjualan.
                                </TableCell>
                             </TableRow>
                        ) : (
                            penjualan.map((p) => (
                                <TableRow
                                    key={p.id}
                                    hover 
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 }, cursor: 'pointer' }}
                                    component={RouterLink}
                                    to={`/penjualan/detail/${p.id}`}
                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                >
                                    <TableCell>NOTA_{p.id}</TableCell>
                                    <TableCell>{formatDate(p.tgl)}</TableCell>
                                    <TableCell>{p.customer ? p.customer.nama : 'N/A'}</TableCell>
                                    <TableCell>{formatRupiah(p.subtotal)}</TableCell>
                                    <TableCell align="center">
                                        <Box onClick={(e) => e.stopPropagation()}>
                                            <Button
                                                component={RouterLink}
                                                to={`/penjualan/edit/${p.id}`}
                                                variant="outlined"
                                                size="small"
                                                sx={{ mr: 1 }}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(p.id);
                                                }}
                                                variant="outlined"
                                                color="error"
                                                size="small"
                                            >
                                                Hapus
                                            </Button>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default PenjualanList;