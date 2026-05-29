// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// import {
//     Container,
//     Grid,
//     Card,
//     CardMedia,
//     Typography,
//     CircularProgress,
//     Box,
//     Button,
// } from "@mui/material";

// function ProductDetailPage() {
    
//     const { id } = useParams();

//     const [product, setProduct] = useState(null);
//     const [loading, setLoading] = useState(true);

//     // Fetch Single Product
//     useEffect(() => {
//         axios
//             .get(`https://fakestoreapi.com/products/${id}`)
//             .then((res) => {
//                 setProduct(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.log(err);
//                 setLoading(false);
//             });
//     }, [id]);

//     // Loader
//     if (loading) {
//         return (
//             <Box
//                 sx={{
//                     display: "flex",
//                     justifyContent: "center",
//                     mt: 5,
//                 }}
//             >
//                 <CircularProgress />
//             </Box>
//         );
//     }

//     return (
//         <Container sx={{ mt: 5 }}>
//             <Card sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
//                 <Grid container spacing={4}>

//                     {/* Product Image */}
//                     <Grid item xs={12} md={5}>
//                         <CardMedia
//                             component="img"
//                             image={product.image}
//                             alt={product.title}
//                             sx={{
//                                 height: 400,
//                                 objectFit: "contain",
//                             }}
//                         />
//                     </Grid>

//                     {/* Product Details */}
//                     <Grid item xs={12} md={7}>
//                         <Typography
//                             variant="h4"
//                             fontWeight="bold"
//                             gutterBottom
//                         >
//                             {product.title}
//                         </Typography>

//                         <Typography
//                             variant="body1"
//                             color="text.secondary"
//                             sx={{ mt: 2 }}
//                         >
//                             {product.description}
//                         </Typography>

//                         <Typography
//                             variant="h5"
//                             color="primary"
//                             sx={{ mt: 3, fontWeight: "bold" }}
//                         >
//                             ${product.price}
//                         </Typography>

//                         <Typography sx={{ mt: 2 }}>
//                             <strong>Category:</strong> {product.category}
//                         </Typography>

//                         <Typography sx={{ mt: 1 }}>
//                             <strong>Rating:</strong> {product.rating?.rate} ⭐
//                         </Typography>

//                         <Button
//                             variant="contained"
//                             size="large"
//                             sx={{ mt: 4 }}
//                         >
//                             Add to Cart
//                         </Button>
//                     </Grid>

//                 </Grid>
//             </Card>
//         </Container>
//     );
// }

// export default ProductDetailPage;



import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import {
    Container,
    Grid,
    Card,
    CardMedia,
    Typography,
    CircularProgress,
    Box,
    Button,
    Snackbar,
    Alert,
} from "@mui/material";

function ProductDetailPage() {

    const { id } = useParams();

    console.log(id)

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    // Snackbar State
    const [open, setOpen] = useState(false);

    // Fetch Single Product
    useEffect(() => {
        axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then((res) => {
                setProduct(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, [id ]);

    // Add To Cart Function
    const handleAddToCart = () => {

        // Get existing cart items
        const existingCart =
            JSON.parse(localStorage.getItem("cart")) || [];

        // Check if product already exists
        // const alreadyExists = existingCart.includes(product.id);
        const alreadyExists = existingCart.includes(product?.id);

        if (!alreadyExists) {
            existingCart.push(product.id);

            // Save updated cart
            localStorage.setItem(
                "cart",
                JSON.stringify(existingCart)
            );
        }

        // Show Success Message
        setOpen(true);
    };

    // Loader
    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container sx={{ mt: 5 }}>
            <Card
                sx={{
                    p: 4,
                    borderRadius: 4,
                    boxShadow: 4,
                }}
            >
                <Grid container spacing={4}>

                    {/* Product Image */}
                    <Grid item xs={12} md={5}>
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.title}
                            sx={{
                                height: 400,
                                objectFit: "contain",
                                backgroundColor: "#f9f9f9",
                                borderRadius: 3,
                                p: 2,
                            }}
                        />
                    </Grid>

                    {/* Product Details */}
                    <Grid item xs={12} md={7}>
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            gutterBottom
                        >
                            {product.title}
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{
                                mt: 2,
                                lineHeight: 1.8,
                            }}
                        >
                            {product.description}
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                mt: 3,
                                fontWeight: "bold",
                                color: "#1976d2",
                            }}
                        >
                            ${product.price}
                        </Typography>

                        <Typography sx={{ mt: 3 }}>
                            <strong>Category:</strong>{" "}
                            {product.category}
                        </Typography>

                        <Typography sx={{ mt: 1 }}>
                            <strong>Rating:</strong>{" "}
                            {product.rating?.rate} ⭐
                        </Typography>

                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleAddToCart}
                            sx={{
                                mt: 4,
                                px: 5,
                                py: 1.5,
                                borderRadius: 3,
                                textTransform: "none",
                                fontWeight: "bold",
                                fontSize: "16px",
                            }}
                        >
                            Add to Cart
                        </Button>
                    </Grid>

                </Grid>
            </Card>

            {/* Success Snackbar */}
            <Snackbar
                open={open}
                autoHideDuration={3000}
                onClose={() => setOpen(false)}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setOpen(false)}
                >
                    Product added to cart successfully!
                </Alert>
            </Snackbar>
        </Container>
    );
}

export default ProductDetailPage;