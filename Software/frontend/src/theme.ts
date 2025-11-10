import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
	interface PaletteOptions {
		custom?: { main: string };
	}
	interface Palette {
		custom?: { main: string };
	}
}

let palette = {
	primary: {
		main: "#194ad2",
	},

	secondary: {
		main: "#633cccff",
	},

	success: {
		main: "#49c444ff",
	},

	tonalOffset: {
		light: 0.2,
		dark: 0.4,
	},
};

export const theme = createTheme({
	typography: {
		fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
	},
	cssVariables: true,
	colorSchemes: {
		dark: {
			palette: {
				mode: "dark",
				...palette,
			},
		},
		light: {
			palette: {
				mode: "light",
				...palette,
			},
		},
	},

	shape: {
		borderRadius: 4,
	},
});

export default theme;
