import React, { useState } from "react";
import ProductList from "./ProductList";
import SearchBar from "./SearchBar";
import ProductsData from "./ProductsData";

function Products() {
  const [cart, setCart] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(ProductsData);
  const [showCheckout, setShowCheckout] = useState(false);

  const filterByCategory = (category) => {
    if (category === "All") {
      setFilteredProducts(ProductsData);
    } else {
      const filtered = ProductsData.filter(
        (product) => product.category === category
      );
      setFilteredProducts(filtered);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  };

  
  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (showCheckout) {
    return (
      <div style={{ padding: "20px" }}>
        <h1> Bill Summary</h1>

        {cart.map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            <p>{item.name}</p>
            <p>₹{item.price} × {item.quantity}</p>
            <p>Subtotal: ₹{item.price * item.quantity}</p>
            <hr />
          </div>
        ))}

        <h2>Total Amount: ₹{totalPrice}</h2>

        <button
          onClick={() => setShowCheckout(false)}
          style={{ marginRight: "10px", padding: "10px" }}
        >
          Back to Cart
        </button>

        <button
          onClick={() => {
            alert("Order Placed Successfully!");
            setCart([]);
            setShowCheckout(false);
          }}
          style={{
            padding: "10px",
            backgroundColor: "green",
            color: "white",
            border: "none",
          }}
        >
          Place Order
        </button>
      </div>
    );
  }

  return (
    <div>
      <SearchBar
        products={ProductsData}
        setFilteredProducts={setFilteredProducts}
      />

      <div style={{ margin: "20px 0" }}>
        <button onClick={() => filterByCategory("All")}>All</button>
        <button onClick={() => filterByCategory("Shoes")}>Shoes</button>
        <button onClick={() => filterByCategory("Dresses")}>Dresses</button>
        <button onClick={() => filterByCategory("Electronics")}>Electronics</button>
        <button onClick={() => filterByCategory("Accessories")}>Accessories</button>
        <button onClick={() => filterByCategory("Appliances")}>Appliances</button>
      </div>

      
      <div style={{ display: "flex" }}>
        <div style={{ flex: 3 }}>
          <ProductList
            products={filteredProducts}
            addToCart={addToCart}
          />
        </div>

        <div
          style={{
            flex: 1,
            marginLeft: "20px",
            border: "1px solid #ccc",
            padding: "10px",
            backgroundColor: "#f9f9f9",
            height: "fit-content",
            position: "sticky",
            top: "20px",
          }}
        >
          <h2>🛒 Cart</h2>

          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={{ marginBottom: "15px" }}>
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>

                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h3>Total: ₹{totalPrice}</h3>

              <button
                onClick={() => setShowCheckout(true)}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  width: "100%",
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;