import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import Login from "./components/Login";
import Productdetails from "./components/Productdetails";
import Getname from "./components/Getname";
import Displaydata from "./components/Displaydata";
import Notfound from "./components/Notfound";

function App() {
    const [data, setData] = useState("");

    return (
        <BrowserRouter>
            <Navbar />

            <Getname data={data} setData={setData} />
            <Displaydata data={data} />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Product />} />
                <Route path="/login" element={<Login />} />
                <Route
                    path="/product/:id"
                    element={<Productdetails />}
                />
                <Route path="*" element={<Notfound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;