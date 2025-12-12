const { createTheme } = require("@mui/material/styles");
 
//color variables
const backgroundColor = "#e97516ff";
const primaryColor  = "#5BC0BE";
const secondaryColor = "#e97516ff";
const textColor = "#FFFFFF";
const highlightColor = "#3A506B";
const  highlightbronzeColor= "#AE7432";
 
 
//light theme
let theme = createTheme({
    palette: {
        mode: "light",
        background : {
            default: backgroundColor
        },
        primary : {
            main :primaryColor
        },
        secondary:{
            main: secondaryColor
        },
        tertiary : {
            main :highlightbronzeColor
        },
        icon:{
            main: textColor
        },
        error:
        {
            main: "#ff0000ff"
        },
    }
});
 
 
//dark variables
const backgroundColorDark = "#ff0000ff";
const primaryColorDark  = "#000000ff";
const secondaryColorDark = "#1C2541";
const textColorDark = "#0B132B";
const highlightColorDark = "#abadaeff";
const  highlightbronzeColorDark= "#d28732ff";
 
//dark theme
let darkTheme = createTheme({
    palette: {
        mode: "dark",
        background : {
            default: backgroundColorDark
        },
        primary : {
            main :primaryColorDark
        },
        secondary:{
            main: secondaryColorDark
        },
        tertiary : {
            main :highlightbronzeColorDark
        },
        icon:{
            main: textColorDark
        },
        error:
        {
            main: "#ff0000ff"
        },
    }
});
 
 
export {theme};
export {darkTheme}