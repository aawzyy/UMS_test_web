import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import pelangganService from '../services/pelangganService';
import { 
    Table, TableBody, TableCell, TableContainer, 
    TableHead, TableRow, Paper, Button, Typography, Box, CircularProgress 
} from '@mui/material';

const PelangganList = () => {
    const [pelanggan, setPelanggan] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        pelangganService.getAll()
            .then(response => setPelanggan(response.data))
            .catch(error => setError("Gagal memuat data pelanggan."))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            pelangganService.remove(id)
                .then(() => setPelanggan(pelanggan.filter(p => p.id !== id)))
                .catch(error => console.error("Error deleting customer!", error));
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
                    Master Data Pelanggan
                </Typography>
                <Button component={Link} to="/pelanggan/baru" variant="contained" color="primary">
                    Tambah Pelanggan
                </Button>
            </Box>
            <TableContainer> 
                <Table sx={{ minWidth: 650 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>ID</b></TableCell>
                            <TableCell><b>Nama</b></TableCell>
                            <TableCell><b>Domisili</b></TableCell>
                            <TableCell><b>Jenis Kelamin</b></TableCell>
                            <TableCell align="center"><b>Aksi</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {pelanggan.map((p) => (
                            <TableRow key={p.id}>
                                <TableCell>{p.id}</TableCell>
                                <TableCell>{p.nama}</TableCell>
                                <TableCell>{p.domisili}</TableCell>
                                <TableCell>{p.jenis_kelamin}</TableCell>
                                <TableCell align="center">
                                    <Button 
                                        component={Link} 
                                        to={`/pelanggan/edit/${p.id}`} 
                                        variant="outlined" 
                                        size="small"
                                    >
                                        Edit
                                    </Button>
                                    <Button 
                                        onClick={() => handleDelete(p.id)} 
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

export default PelangganList;