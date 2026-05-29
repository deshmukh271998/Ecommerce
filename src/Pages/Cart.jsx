import React, { useEffect, useState } from "react";
import axios from "axios";

import {
    Container,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Box,
    CircularProgress,
    Button,
    IconButton,
    Divider,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import Navbars from "../Components/Navbars";

function Cart() {

    const [cartProducts, setCartProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Cart Products
    useEffect(() => {

        const cartIds =
            JSON.parse(localStorage.getItem("cart")) || [];

        // If cart empty
        if (cartIds.length === 0) {
            setLoading(false);
            return;
        }

        // Fetch all products by ids
        Promise.all(
            cartIds.map((id) =>
                axios.get(`https://fakestoreapi.com/products/${id}`)
            )
        )
            .then((responses) => {

                const productsData =
                    responses.map((res) => res.data);

                setCartProducts(productsData);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });

    }, []);

    // Remove Product
    const handleRemove = (id) => {

        const updatedProducts =
            cartProducts.filter((item) => item.id !== id);

        setCartProducts(updatedProducts);

        // Update localStorage
        const updatedIds =
            updatedProducts.map((item) => item.id);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedIds)
        );
    };

    // Calculate Total
    const totalPrice = cartProducts.reduce(
        (total, item) => total + item.price,
        0
    );

    // Loader
    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 10,
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <>
        <Navbars />
        <Container sx={{ mt: 5, mb: 5 }}>

            {/* Heading */}
            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Shopping Cart
            </Typography>

            <Divider sx={{ mb: 4 }} />

            {/* Empty Cart */}
            {cartProducts.length === 0 ? (
                <Box
                    sx={{
                        textAlign: "center",
                        mt: 10,
                    }}
                >
                    <Typography
                        variant="h5"
                        color="text.secondary"
                    >
                        Your cart is empty 🛒
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={4}>

                    {/* Cart Products */}
                    <Grid item xs={12} md={8}>

                        {cartProducts.map((product) => (

                            <Card
                                key={product.id}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    p: 2,
                                    mb: 3,
                                    borderRadius: 4,
                                    boxShadow: 3,
                                }}
                            >

                                {/* Product Image */}
                                <CardMedia
                                    component="img"
                                    image={product.image}
                                    alt={product.title}
                                    sx={{
                                        width: 140,
                                        height: 140,
                                        objectFit: "contain",
                                        backgroundColor: "#f9f9f9",
                                        borderRadius: 3,
                                        p: 2,
                                    }}
                                />

                                {/* Product Info */}
                                <CardContent
                                    sx={{
                                        flex: 1,
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                    >
                                        {product.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            mt: 1,
                                            mb: 2,
                                        }}
                                    >
                                        {product.description?.slice(0, 100)}...
                                    </Typography>

                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: "#1976d2",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        ${product.price}
                                    </Typography>
                                </CardContent>

                                {/* Remove Button */}
                                <IconButton
                                    color="error"
                                    onClick={() =>
                                        handleRemove(product.id)
                                    }
                                >
                                    <DeleteIcon />
                                </IconButton>

                            </Card>
                        ))}
                    </Grid>

                    {/* Order Summary */}
                    <Grid item xs={12} md={4}>

                        <Card
                            sx={{
                                p: 3,
                                borderRadius: 4,
                                boxShadow: 3,
                                position: "sticky",
                                top: 100,
                            }}
                        >
                            <Typography
                                variant="h5"
                                fontWeight="bold"
                                gutterBottom
                            >
                                Order Summary
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 2,
                                }}
                            >
                                <Typography>
                                    Total Items
                                </Typography>

                                <Typography fontWeight="bold">
                                    {cartProducts.length}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 3,
                                }}
                            >
                                <Typography>
                                    Total Price
                                </Typography>

                                <Typography
                                    fontWeight="bold"
                                    color="primary"
                                >
                                    ${totalPrice.toFixed(2)}
                                </Typography>
                            </Box>

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                sx={{
                                    py: 1.5,
                                    borderRadius: 3,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                Proceed to Checkout
                            </Button>

                        </Card>

                    </Grid>

                </Grid>
            )}
        </Container>
        </>
    );
}

export default Cart;