import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import pelangganService from '../services/pelangganService';
import barangService from '../services/barangService';
import penjualanService from '../services/penjualanService';
import {
    Box, Button, FormControl, InputLabel, MenuItem, Select, TextField,
    Typography, Paper, Grid, IconButton, CircularProgress
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

const PenjualanForm = () => {
    const [allCustomers, setAllCustomers] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [customerId, setCustomerId] = useState('');
    const [tgl, setTgl] = useState(new Date().toISOString().slice(0, 10));
    const [items, setItems] = useState([{ product_id: '', qty: 1, harga: 0 }]);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        setLoading(true);
        const fetchMasters = Promise.all([
            pelangganService.getAll(),
            barangService.getAll()
        ]);

        fetchMasters.then(([customersRes, productsRes]) => {
            setAllCustomers(customersRes.data);
            setAllProducts(productsRes.data);

            if (id) {
                return penjualanService.getById(id);
            }
            return Promise.resolve(null);
        })
            .then(saleRes => {
                if (saleRes) {
                    const sale = saleRes.data;
                    setTgl(sale.tgl.slice(0, 10));
                    setCustomerId(sale.customer_id);

                    const loadedItems = sale.items.map(item => ({
                        product_id: item.product_id,
                        qty: item.qty,
                        harga: item.product ? item.product.harga : 0
                    }));
                    setItems(loadedItems);
                }
            })
            .catch(error => console.error("Error fetching data!", error))
            .finally(() => setLoading(false));
    }, [id]);

    const handleItemChange = (index, event) => {
        const newItems = [...items];
        const { name, value } = event.target;
        newItems[index][name] = value;

        if (name === "product_id") {
            const selectedProduct = allProducts.find(p => p.id == value);
            newItems[index].harga = selectedProduct ? selectedProduct.harga : 0;
        }
        setItems(newItems);
    };

    const handleAddItem = () => {
        setItems([...items, { product_id: '', qty: 1, harga: 0 }]);
    };

    const handleRemoveItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const subtotal = useMemo(() => {
        return items.reduce((total, item) => total + (item.harga * item.qty), 0);
    }, [items]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const itemsToSubmit = items.map(item => ({
            product_id: item.product_id,
            qty: parseInt(item.qty, 10)
        }));

        const saleData = {
            tgl,
            customer_id: customerId,
            items: itemsToSubmit,
        };

        const promise = id
            ? penjualanService.update(id, saleData)
            : penjualanService.create(saleData);

        promise
            .then(() => navigate('/penjualan'))
            .catch(error => console.error("Error saving sale!", error));
    };

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Paper sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
                {id ? 'Edit Transaksi' : 'Buat Transaksi Baru'}
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <FormControl fullWidth margin="normal" required>
                            <InputLabel id="customer-label">Pelanggan</InputLabel>
                            <Select
                                labelId="customer-label"
                                label="Pelanggan"
                                value={customerId}
                                onChange={(e) => setCustomerId(e.target.value)}
                            >
                                <MenuItem value=""><em>Pilih Pelanggan</em></MenuItem>
                                {allCustomers.map(c => <MenuItem key={c.id} value={c.id}>{c.nama}</MenuItem>)}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <TextField
                            label="Tanggal"
                            type="date"
                            value={tgl}
                            onChange={(e) => setTgl(e.target.value)}
                            margin="normal"
                            fullWidth
                            required
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                </Grid>

                <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>Item Penjualan</Typography>
                {items.map((item, index) => (
                    <Grid container spacing={2} key={index} sx={{ mb: 2, alignItems: 'center' }}>
                        <Grid item xs={6} md={5}>
                            <FormControl fullWidth>
                                <InputLabel id={`item-label-${index}`}>Barang</InputLabel>
                                <Select
                                    labelId={`item-label-${index}`}
                                    label="Barang"
                                    name="product_id"
                                    value={item.product_id}
                                    onChange={(e) => handleItemChange(index, e)}
                                    required
                                >
                                    <MenuItem value=""><em>Pilih Barang</em></MenuItem>
                                    {allProducts.map(p => <MenuItem key={p.id} value={p.id}>{p.nama}</MenuItem>)}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4} md={2}>
                            <TextField
                                label="Qty"
                                type="number"
                                name="qty"
                                value={item.qty}
                                onChange={(e) => handleItemChange(index, e)}
                                fullWidth
                                required
                                inputProps={{ min: 1 }}
                            />
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Typography>
                                Sub-Item: {formatRupiah(item.harga * item.qty)}
                            </Typography>
                        </Grid>
                        <Grid item xs={2} md={2}>
                            <IconButton onClick={() => handleRemoveItem(index)} color="error">
                                <DeleteIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                ))}

                <Button
                    startIcon={<AddIcon />}
                    onClick={handleAddItem}
                    variant="outlined"
                    sx={{ mt: 1 }}
                >
                    Tambah Item
                </Button>

                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5">Total: {formatRupiah(subtotal)}</Typography>
                    
                    <Box> 
                        <Button 
                            type="submit" 
                            variant="contained" 
                            color="primary" 
                            size="large"
                            sx={{ mr: 1 }} 
                        >
                            Simpan Transaksi
                        </Button>
                        <Button
                            variant="outlined"
                            size="large"
                            onClick={() => navigate('/penjualan')}
                        >
                            Batal
                        </Button>
                    </Box>

                </Box>
            </Box>
        </Paper>
    );
};

export default PenjualanForm;