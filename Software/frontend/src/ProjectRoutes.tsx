import { Routes, Route } from "react-router";
import App from "./Pages/App/App";
import Landing from "./Pages/Landing";

export default function ProjectRoutes() {
	return (
		<Routes>
			<Route path="/" element={<Landing />} />

			<Route path="/app/*" element={<App />} />
		</Routes>
	);
}
