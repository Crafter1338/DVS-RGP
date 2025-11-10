import { useEffect, useState } from "react";
import { createContext, useContext } from "react";

type ViewportContextType = {
	width: number;
	height: number;
};

const Context = createContext<ViewportContextType>({
	width: 0,
	height: 0,
});

export function ViewportProvider({ children }: { children: React.ReactNode }) {
	const [height, setHeight] = useState(window.innerHeight);
	const [width, setWidth] = useState(window.innerWidth);

	useEffect(() => {
		const handleResize = () => {
			setHeight(window.innerHeight);
			setWidth(window.innerWidth);
		};

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return (
		<Context.Provider value={{ width, height }}>
			<div style={{ width: width, height: height }}>{children}</div>
		</Context.Provider>
	);
}

export function useViewport() {
	return useContext(Context);
}
