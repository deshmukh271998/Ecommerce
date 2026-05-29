import React from "react";
import Navbars from "../Components/Navbars";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Avatar,
} from "@mui/material";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SecurityIcon from "@mui/icons-material/Security";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import DiscountIcon from "@mui/icons-material/Discount";
import Footer from "./Footer";

function Home() {
  const heroImages = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  ];

  const services = [
    {
      icon: <LocalShippingIcon fontSize="large" />,
      title: "Fast Delivery",
      desc: "Lightning fast shipping with safe doorstep delivery.",
    },
    {
      icon: <SecurityIcon fontSize="large" />,
      title: "Secure Payment",
      desc: "100% secure payment methods for worry-free shopping.",
    },
    {
      icon: <SupportAgentIcon fontSize="large" />,
      title: "24/7 Support",
      desc: "Our support team is available anytime for your help.",
    },
    {
      icon: <DiscountIcon fontSize="large" />,
      title: "Best Offers",
      desc: "Amazing discounts and deals on premium products.",
    },
  ];

  return (
    <>
      <Navbars />

      {/* HERO SECTION */}
      <Box
        sx={{
          background:
            "linear-gradient(to right, #0f172a, #1e293b, #111827)",
          color: "white",
          py: 10,
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={5} alignItems="center">

            {/* LEFT CONTENT */}
            <Grid item xs={12} md={6}>
              <Typography
                variant="overline"
                sx={{
                  backgroundColor: "#facc15",
                  color: "#000",
                  px: 2,
                  py: 1,
                  borderRadius: 5,
                  fontWeight: "bold",
                  letterSpacing: 1,
                }}
              >
                TRENDING ECOMMERCE STORE
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: "bold",
                  mt: 3,
                  lineHeight: 1.2,
                }}
              >
                Discover Modern
                <span style={{ color: "#facc15" }}> Shopping </span>
                Experience
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: "#cbd5e1",
                  mt: 3,
                  mb: 4,
                  lineHeight: 1.8,
                }}
              >
                Explore premium fashion, electronics, accessories,
                and lifestyle products with unbeatable prices and
                lightning-fast delivery.
              </Typography>

              <Box sx={{ display: "flex", gap: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: "#facc15",
                    color: "#000",
                    px: 4,
                    py: 1.5,
                    fontWeight: "bold",
                    borderRadius: 3,
                    "&:hover": {
                      backgroundColor: "#eab308",
                    },
                  }}
                >
                  Shop Now
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    "&:hover": {
                      borderColor: "#facc15",
                      color: "#facc15",
                    },
                  }}
                >
                  Explore
                </Button>
              </Box>
            </Grid>

            {/* RIGHT IMAGE CAROUSEL */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2,1fr)",
                  gap: 2,
                }}
              >
                {heroImages.map((img, index) => (
                  <Box
                    key={index}
                    component="img"
                    src={`${img}?auto=format&fit=crop&w=800&q=80`}
                    alt="product"
                    sx={{
                      width: "100%",
                      height: index === 0 ? 420 : 200,
                      objectFit: "cover",
                      borderRadius: 5,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                      gridColumn: index === 0 ? "span 2" : "span 1",
                      transition: "0.4s",
                      "&:hover": {
                        transform: "scale(1.03)",
                      },
                    }}
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* WHAT WE PROVIDE */}
      <Box sx={{ py: 10, backgroundColor: "#f8fafc" }}>
        <Container>
          <Typography
            variant="h3"
            align="center"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: "#0f172a",
            }}
          >
            What We Provide
          </Typography>

          <Typography
            align="center"
            sx={{
              color: "#64748b",
              mb: 7,
              maxWidth: 700,
              mx: "auto",
            }}
          >
            We focus on delivering the best ecommerce experience
            with premium quality products and excellent customer service.
          </Typography>

          <Grid container spacing={8}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={3}  key={index}>
                <Card
                  sx={{
                    borderRadius: 5,
                    textAlign: "center",
             
                    height: "100%",
                    transition: "0.4s",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    },
                  }}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: "#facc15",
                        width: 70,
                        height: 70,
                        mx: "auto",
                        mb: 3,
                      }}
                    >
                      {service.icon}
                    </Avatar>

                    <Typography
                      variant="h5"
                      sx={{ fontWeight: "bold", mb: 2 }}
                    >
                      {service.title}
                    </Typography>

                    <Typography color="text.secondary">
                      {service.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SALE BANNER */}
      <Box
        sx={{
          py: 10,
          background:
            "linear-gradient(to right, #facc15, #f59e0b)",
          textAlign: "center",
        }}
      >
        <Container>
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              color: "#111827",
              mb: 3,
            }}
          >
            Mega Sale is Live 🔥
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "#1f2937",
              mb: 4,
            }}
          >
            Up to 50% OFF on Electronics, Fashion & Accessories
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#111827",
              px: 5,
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#000",
              },
            }}
          >
            Start Shopping
          </Button>
        </Container>
      </Box>


      <Footer/>
    </>
  );
}

export default Home;