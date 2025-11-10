import { ViewportProvider } from "./ViewportContext";

export default function Contexts({ children }: { children: React.ReactNode }) {
	return <ViewportProvider>{children}</ViewportProvider>;
}
