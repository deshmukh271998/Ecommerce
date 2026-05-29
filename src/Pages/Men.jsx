import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Container,
  CircularProgress,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import { Link } from "react-router-dom";
import Navbars from "../Components/Navbars";

function Men() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sorting state
  const [sortOrder, setSortOrder] = useState("");

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch Products
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setAllProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  // Search Function
  const handleSearch = (value) => {
    setSearchTerm(value);

    const filteredProducts = allProducts.filter((product) =>
      product.title.toLowerCase().includes(value.toLowerCase())
    );

    setProducts(filteredProducts); 
  };

  // Sorting Function
  const handleSort = (order) => {
    setSortOrder(order);

    const sortedProducts = [...products].sort((a, b) => {
      if (order === "lowToHigh") {
        return a.price - b.price;
      } else if (order === "highToLow") {
        return b.price - a.price;
      }
      return 0;
    });

    setProducts(sortedProducts);
  };

  return (
     
    <>
    <Navbars />
    
    <Container sx={{ mt: 4 }}>
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Men Products
        </Typography>

        {/* Search + Filter */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          {/* Search Box */}
          <TextField
            size="small"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            sx={{
              minWidth: 250,
              backgroundColor: "#fff",
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          {/* Sort Dropdown */}
          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel>Sort By Price</InputLabel>

            <Select
              value={sortOrder}
              label="Sort By Price"
              onChange={(e) => handleSort(e.target.value)}
            >
              <MenuItem value="lowToHigh">
                Price: Low to High
              </MenuItem>

              <MenuItem value="highToLow">
                Price: High to Low
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Loader */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {products.length > 0 ? (
            products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Link
                  to={`/men/${product.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <Card
                    sx={{
                      maxWidth: 270,
                      margin: "auto",
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: 3,
                      transition: "0.3s ease",
                      height: "100%",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.title}
                      sx={{
                        height: 220,
                        objectFit: "contain",
                        p: 2,
                        backgroundColor: "#f9f9f9",
                      }}
                    />

                    <CardContent>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: "bold",
                          fontSize: "15px",
                          height: 45,
                          overflow: "hidden",
                        }}
                      >
                        {product.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          fontSize: "13px",
                          height: 45,
                          overflow: "hidden",
                          mt: 1,
                        }}
                      >
                        {product.description}
                      </Typography>

                      <Typography
                        variant="h6"
                        sx={{
                          mt: 2,
                          color: "#1976d2",
                          fontWeight: "bold",
                        }}
                      >
                        ${product.price}
                      </Typography>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))
          ) : (
            <Typography
              variant="h6"
              sx={{
                mt: 5,
                textAlign: "center",
                width: "100%",
                color: "gray",
              }}
            >
              No products found
            </Typography>
          )}
        </Grid>
      )}
    </Container>
    </>
  );
}

export default Men;