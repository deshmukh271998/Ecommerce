import React, { useState } from "react";
import { Link } from "react-router-dom";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";

import MenuIcon from "@mui/icons-material/Menu";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

function Navbars() {
    const [open, setOpen] = useState(false);

    // Get email from localStorage
    const email = localStorage.getItem("email");

    const navItems = [
        { name: "Home", path: "/home" },
        { name: "products", path: "/men" },
        { name: "Cart", path: "/cart" },
      
    ];

    const toggleDrawer = (state) => () => {
        setOpen(state);
    };

    return (
        <>
            <AppBar
                position="sticky"
                elevation={3}
                sx={{
                    background: "#ffffff",
                    color: "#222",
                    px: 2,
                }}
            >
                <Toolbar>
                    {/* Logo */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            flexGrow: 1,
                        }}
                    >
                        <ShoppingBagIcon
                            sx={{
                                color: "#000",
                                fontSize: 30,
                            }}
                        />

                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                letterSpacing: 1,
                                color: "#111",
                            }}
                        >
                            MyStore
                        </Typography>
                    </Box>

                    {/* Desktop Menu */}
                    <Box
                        sx={{
                            display: { xs: "none", md: "flex" },
                            gap: 2,
                            alignItems: "center",
                        }}
                    >
                        {navItems.map((item) => (
                            <Button
                                key={item.name}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color: "#333",
                                    fontWeight: 600,
                                    textTransform: "none",
                                    fontSize: "15px",
                                    "&:hover": {
                                        color: "#1976d2",
                                        backgroundColor: "transparent",
                                    },
                                }}
                            >
                                {item.name}
                            </Button>
                        ))}

                        {/* Welcome User */}
                        {email && (
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    ml: 2,
                                    background: "#f5f5f5",
                                    px: 2,
                                    py: 1,
                                    borderRadius: "20px",
                                }}
                            >
                                <Avatar
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        bgcolor: "#1976d2",
                                        fontSize: 14,
                                    }}
                                >
                                    {email.charAt(0).toUpperCase()}
                                </Avatar>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 500,
                                        color: "#333",
                                    }}
                                >
                                    Welcome, {email}
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    {/* Mobile Menu Icon */}
                    <IconButton
                        edge="end"
                        sx={{
                            display: { md: "none" },
                            color: "#111",
                        }}
                        onClick={toggleDrawer(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={open}
                onClose={toggleDrawer(false)}
            >
                <Box
                    sx={{
                        width: 260,
                        height: "100%",
                        background: "#fafafa",
                    }}
                    role="presentation"
                    onClick={toggleDrawer(false)}
                >
                    {/* User Info */}
                    {email && (
                        <Box
                            sx={{
                                p: 3,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Avatar sx={{ bgcolor: "#1976d2" }}>
                                {email.charAt(0).toUpperCase()}
                            </Avatar>

                            <Box>
                                <Typography fontWeight="bold">
                                    Welcome
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    {email}
                                </Typography>
                            </Box>
                        </Box>
                    )}

                    <Divider />

                    {/* Menu Items */}
                    <List>
                        {navItems.map((item) => (
                            <ListItem key={item.name} disablePadding>
                                <ListItemButton
                                    component={Link}
                                    to={item.path}
                                >
                                    <ListItemText primary={item.name} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
}

export default Navbars;