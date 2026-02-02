import { useState } from "react";
import Header from "./components/header";
import HotDeals from "./components/HotDeals";
import FarmFresh from "./components/FarmFresh";
import Footer from "./components/Footer";

function App() {
  const [searchText, setSearchText] = useState("");
  const [cart, setCart] = useState({});

  const cartCount = Object.values(cart).reduce(
    (total, qty) => total + qty,
    0
  );

  return (
    <>
      <Header
        cartCount={cartCount}
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <HotDeals
        cart={cart}
        setCart={setCart}
        searchText={searchText}
      />

      <FarmFresh
        cart={cart}
        setCart={setCart}
        searchText={searchText}
      />

      <Footer />
    </>
  );
}

export default App;
