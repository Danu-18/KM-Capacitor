import { Provider } from "react-redux";
import { store, persistor } from "../redux/store";
import { PersistGate } from "redux-persist/lib/integration/react";
import { RouteGuard } from "../components/RouteGuard";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
	// Use the layout defined at the page level, if available
	const getLayout = Component.getLayout || ((page) => page);
	const layout = getLayout(<Component {...pageProps} />);

	return (
		<Provider store={store}>
			<PersistGate persistor={persistor}>
				<RouteGuard>{layout}</RouteGuard>
			</PersistGate>
		</Provider>
	);
}
