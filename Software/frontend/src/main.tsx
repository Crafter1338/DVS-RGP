import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Contexts from "./Contexts/index.tsx";
import ProjectRoutes from "./ProjectRoutes.tsx";
import { BrowserRouter } from "react-router";

import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import theme from "./theme.ts";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<ThemeProvider theme={theme} noSsr>
				<CssBaseline />
				<Contexts>
					<ProjectRoutes />
				</Contexts>
			</ThemeProvider>
		</BrowserRouter>
	</StrictMode>
);
