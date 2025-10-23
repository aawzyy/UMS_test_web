import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import barangService from '../services/barangService';
import { Box, Button, TextField, Typography, Paper, Grid } from '@mui/material';

const BarangForm = () => {
    const [nama, setNama] = useState('');
    const [kategori, setKategori] = useState('');
    const [harga, setHarga] = useState(0);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            barangService.getById(id)
                .then(response => {
                    const barang = response.data;
                    setNama(barang.nama);
                    setKategori(barang.kategori);
                    setHarga(barang.harga);
                })
                .catch(error => console.error("Error fetching product data!", error));
        }
    }, [id]);

    const handleSubmit = (event) => {
        event.preventDefault();
        const barangData = { nama, kategori, harga };

        const promise = id 
            ? barangService.update(id, barangData)
            : barangService.create(barangData);

        promise
            .then(() => navigate('/barang'))
            .catch(error => console.error("There was an error saving the product!", error));
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 600, margin: 'auto' }}>
            <Typography variant="h5" component="h2" gutterBottom>
                {id ? 'Edit Barang' : 'Tambah Barang Baru'}
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <TextField
                            label="Nama Barang"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            variant="outlined"
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Kategori"
                            value={kategori}
                            onChange={(e) => setKategori(e.target.value)}
                            variant="outlined"
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Harga"
                            type="number"
                            value={harga}
                            onChange={(e) => setHarga(e.target.value)}
                            variant="outlined"
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12} sx={{ mt: 2 }}> 
                        <Box sx={{ display: 'flex', gap: 1 }}> 
                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                size="large"
                            >
                                Simpan
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                onClick={() => navigate('/barang')} 
                            >
                                Batal
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Paper>
    );
};

export default BarangForm;