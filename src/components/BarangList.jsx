import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import barangService from '../services/barangService';
import { 
    Table, TableBody, TableCell, TableContainer, 
    TableHead, TableRow, Paper, Button, Typography, Box, CircularProgress 
} from '@mui/material';

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        minimumFractionDigits: 0 
    }).format(number);
};

const BarangList = () => {
    const [barang, setBarang] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        barangService.getAll()
            .then(response => setBarang(response.data))
            .catch(error => setError("Gagal memuat data barang."))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            barangService.remove(id)
                .then(() => setBarang(barang.filter(b => b.id !== id)))
                .catch(error => console.error("Error deleting product!", error));
        }
    };

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }
    
    if (error) {
        return <Typography color="error" align="center">{error}</Typography>;
    }

    return (
        <Paper sx={{ p: 2 }}> 
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" component="h2">
                    Master Data Barang
                </Typography>
                <Button component={Link} to="/barang/baru" variant="contained" color="primary">
                    Tambah Barang
                </Button>
            </Box>
            <TableContainer>
                <Table sx={{ minWidth: 650 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>ID</b></TableCell>
                            <TableCell><b>Nama</b></TableCell>
                            <TableCell><b>Kategori</b></TableCell>
                            <TableCell><b>Harga</b></TableCell>
                            <TableCell align="center"><b>Aksi</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {barang.map((b) => (
                            <TableRow key={b.id}>
                                <TableCell>{b.id}</TableCell>
                                <TableCell>{b.nama}</TableCell>
                                <TableCell>{b.kategori}</TableCell>
                                <TableCell>{formatRupiah(b.harga)}</TableCell>
                                <TableCell align="center">
                                    <Button 
                                        component={Link} 
                                        to={`/barang/edit/${b.id}`} 
                                        variant="outlined" 
                                        size="small"
                                    >
                                        Edit
                                    </Button>
                                    <Button 
                                        onClick={() => handleDelete(b.id)} 
                                        variant="outlined" 
                                        color="error" 
                                        size="small" 
                                        sx={{ ml: 1 }}
                                    >
                                        Hapus
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default BarangList;