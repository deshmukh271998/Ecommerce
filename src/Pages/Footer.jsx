import React from 'react'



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

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function Footer() {
  return (
 <>
 {/* FOOTER */}
<Box
  sx={{
    backgroundColor: "#0f172a",
    color: "#fff",
    pt: 10,
    pb: 4,
  }}
>
  <Container maxWidth="xl">
    <Grid container spacing={5}>

      {/* BRAND INFO */}
      <Grid item xs={12} md={4}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 2,
            color: "#facc15",
          }}
        >
          Mystore
        </Typography>

        <Typography
          sx={{
            color: "#cbd5e1",
            lineHeight: 1.8,
            mb: 3,
          }}
        >
          Your one-stop destination for premium fashion,
          electronics, accessories, and lifestyle products.
          Experience fast delivery and secure shopping.
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar
            sx={{
              bgcolor: "#1e293b",
              cursor: "pointer",
              "&:hover": {
                bgcolor: "#facc15",
                color: "#000",
              },
            }}
          >
            <FacebookIcon />
          </Avatar>

          <Avatar
            sx={{
              bgcolor: "#1e293b",
              cursor: "pointer",
              "&:hover": {
                bgcolor: "#facc15",
                color: "#000",
              },
            }}
          >
            <InstagramIcon />
          </Avatar>

          <Avatar
            sx={{
              bgcolor: "#1e293b",
              cursor: "pointer",
              "&:hover": {
                bgcolor: "#facc15",
                color: "#000",
              },
            }}
          >
            <TwitterIcon />
          </Avatar>

          <Avatar
            sx={{
              bgcolor: "#1e293b",
              cursor: "pointer",
              "&:hover": {
                bgcolor: "#facc15",
                color: "#000",
              },
            }}
          >
            <LinkedInIcon />
          </Avatar>
        </Box>
      </Grid>

      {/* QUICK LINKS */}
      <Grid item xs={12} sm={6} md={2}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 3 }}
        >
          Quick Links
        </Typography>

        {["Home", "Shop", "Products", "Offers", "Contact"].map(
          (item, index) => (
            <Typography
              key={index}
              sx={{
                mb: 1.5,
                color: "#cbd5e1",
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  color: "#facc15",
                  pl: 1,
                },
              }}
            >
              {item}
            </Typography>
          )
        )}
      </Grid>

      {/* CUSTOMER SUPPORT */}
      <Grid item xs={12} sm={6} md={3}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 3 }}
        >
          Customer Support
        </Typography>

        {[
          "Help Center",
          "Track Order",
          "Return Policy",
          "Shipping Info",
          "Terms & Conditions",
        ].map((item, index) => (
          <Typography
            key={index}
            sx={{
              mb: 1.5,
              color: "#cbd5e1",
              cursor: "pointer",
              transition: "0.3s",
              "&:hover": {
                color: "#facc15",
                pl: 1,
              },
            }}
          >
            {item}
          </Typography>
        ))}
      </Grid>

      {/* NEWSLETTER */}
      <Grid item xs={12} md={3}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", mb: 3 }}
        >
          Newsletter
        </Typography>

        <Typography
          sx={{
            color: "#cbd5e1",
            mb: 3,
            lineHeight: 1.8,
          }}
        >
          Subscribe to get updates about new arrivals,
          special offers and exclusive deals.
        </Typography>

        <Box
          sx={{
            display: "flex",
            backgroundColor: "#1e293b",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              flex: 1,
              padding: "14px",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "#fff",
            }}
          />

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#facc15",
              color: "#000",
              borderRadius: 0,
              px: 3,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#eab308",
              },
            }}
          >
            Subscribe
          </Button>
        </Box>
      </Grid>
    </Grid>

    {/* BOTTOM FOOTER */}
    <Box
      sx={{
        borderTop: "1px solid #1e293b",
        mt: 6,
        pt: 3,
        textAlign: "center",
      }}
    >
      <Typography sx={{ color: "#94a3b8" }}>
        © 2026 ShopVerse. All Rights Reserved.
      </Typography>
    </Box>
  </Container>
</Box>
 
 
 </>
  )
}

export default Footer

