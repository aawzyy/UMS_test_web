import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import penjualanService from '../services/penjualanService';
import {
    Box, Typography, Paper, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, CircularProgress, Alert, Button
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


const PenjualanDetail = () => {
    const [penjualan, setPenjualan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        setLoading(true);
        setError(null);
        penjualanService.getById(id)
            .then(response => {
                setPenjualan(response.data);
            })
            .catch(error => {
                console.error("Error fetching sale detail!", error);
                setError("Gagal memuat detail transaksi.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    if (error) {
        return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
    }

    if (!penjualan) {
        return <Alert severity="warning" sx={{ mt: 2 }}>Data transaksi tidak ditemukan.</Alert>;
    }

    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
                Detail Nota #{penjualan.id}
            </Typography>

            <Box sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
                <Typography variant="body1">
                    <strong>Pelanggan:</strong> {penjualan.customer?.nama || 'N/A'}
                </Typography>
                <Typography variant="body1">
                    <strong>Tanggal:</strong> {formatDate(penjualan.tgl)}
                </Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>
                    <strong>Total:</strong> {formatRupiah(penjualan.subtotal)}
                </Typography>
            </Box>

            <Typography variant="h6" gutterBottom>
                Item Penjualan:
            </Typography>
            <TableContainer component={Paper} elevation={2}>
                <Table sx={{ minWidth: 650 }}>
                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableRow>
                            <TableCell><b>Nama Barang</b></TableCell>
                            <TableCell align="center"><b>Qty</b></TableCell>
                            <TableCell align="right"><b>Harga Satuan</b></TableCell>
                            <TableCell align="right"><b>Subtotal Item</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {penjualan.items?.map((item) => (
                            <TableRow key={item.id || item.product_id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell component="th" scope="row">
                                    {item.product?.nama || 'N/A'}
                                </TableCell>
                                <TableCell align="center">{item.qty}</TableCell>
                                <TableCell align="right">{formatRupiah(item.product?.harga || 0)}</TableCell>
                                <TableCell align="right">{formatRupiah((item.product?.harga || 0) * item.qty)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{ mt: 3 }}>
                <Button component={Link} to="/penjualan" variant="outlined">
                    Kembali ke Daftar
                </Button>
            </Box>
        </Paper>
    );
};

export default PenjualanDetail;