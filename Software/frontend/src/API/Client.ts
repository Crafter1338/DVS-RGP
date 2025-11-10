import axios from "axios";

export interface FetchParams {
	skip?: number;
	limit?: number;
	sort?: "asc" | "desc" | 1 | -1;
	lean?: boolean;

	populate?: string;
	select?: string;
}

const api = axios.create({
	baseURL: "http://localhost:3000/api",
	timeout: 10_000,
});

export default api;
