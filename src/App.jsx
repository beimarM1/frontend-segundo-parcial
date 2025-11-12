import "./App.css";
import { AppRouter } from "./presentation/views/router/AppRouter";
import { CartProvider } from "./presentation/context/CardContext";
function App() {
  return (
    <CartProvider>
      <AppRouter />
    </CartProvider>
  );
}

export default App;
