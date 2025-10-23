import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import pelangganService from '../services/pelangganService';
import { 
    Box, Button, FormControl, InputLabel, MenuItem, 
    Select, TextField, Typography, Paper, Grid 
} from '@mui/material';

const PelangganForm = () => {
    const [nama, setNama] = useState('');
    const [domisili, setDomisili] = useState('');
    const [jenisKelamin, setJenisKelamin] = useState('PRIA');
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            pelangganService.getById(id)
                .then(response => {
                    const pelanggan = response.data;
                    setNama(pelanggan.nama);
                    setDomisili(pelanggan.domisili);
                    setJenisKelamin(pelanggan.jenis_kelamin);
                })
                .catch(error => console.error("Error fetching customer data!", error));
        }
    }, [id]);

    const handleSubmit = (event) => {
        event.preventDefault();
        const pelangganData = { nama, domisili, jenis_kelamin: jenisKelamin };

        const promise = id 
            ? pelangganService.update(id, pelangganData)
            : pelangganService.create(pelangganData);

        promise
            .then(() => navigate('/pelanggan')) 
            .catch(error => console.error("There was an error saving the customer!", error));
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 600, margin: 'auto' }}>
            <Typography variant="h5" component="h2" gutterBottom>
                {id ? 'Edit Pelanggan' : 'Tambah Pelanggan Baru'}
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <TextField
                            label="Nama"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            variant="outlined"
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            label="Domisili"
                            value={domisili}
                            onChange={(e) => setDomisili(e.target.value)}
                            variant="outlined"
                            fullWidth
                            required
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth required>
                            <InputLabel id="jenis-kelamin-label">Jenis Kelamin</InputLabel>
                            <Select
                                labelId="jenis-kelamin-label"
                                label="Jenis Kelamin"
                                value={jenisKelamin}
                                onChange={(e) => setJenisKelamin(e.target.value)}
                            >
                                <MenuItem value="PRIA">PRIA</MenuItem>
                                <MenuItem value="WANITA">WANITA</MenuItem>
                            </Select>
                        </FormControl>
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
                                onClick={() => navigate('/pelanggan')}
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

export default PelangganForm;