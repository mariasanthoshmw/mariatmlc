 
import Link from 'next/link'
import { useState } from "react";
 
//MUI IMPORTS
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import { darkTheme, theme } from '@/styles/mui/theme';
import { CssBaseline } from '@mui/material';
 
 
 
const { createTheme, ThemeProvider,  } = require("@mui/material/styles");
 
export default function MyAppBar() {
    const[currentTheme,setCurrentTheme] = useState("dark");
 
  return (
    <>
   <ThemeProvider theme={currentTheme === "dark" ? darkTheme : theme}>
    <CssBaseline/>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static">
            <Toolbar>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
             
               <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
                onClick={() =>
                    setCurrentTheme(currentTheme === "dark" ? "light" : "dark")
                }
              >
 
                <DarkModeRoundedIcon/>
              </IconButton>
 
               
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                News
              </Typography>
              <Button color="inherit" href='blog'>Blog</Button>
              <Button color="inherit">Login</Button>
            </Toolbar>
          </AppBar>
        </Box>
         </ThemeProvider>
    </>
  );
}
 
 