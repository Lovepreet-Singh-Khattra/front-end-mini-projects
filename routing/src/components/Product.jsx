import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Product() {
    const [products, setProduct] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then(res => res.json())
            .then(data => setProduct(data.products));
    }, []);

    return (
        <div className="page">
            <h1>Product Component</h1>

            <div className="product-list">
                {products.map((product) => {
                    return (
                        <div className="product-item" key={product.id}>
                            <span>{product.title}</span>

                            <Link to={`/product/${product.id}`}>
                                <button>View Product</button>
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Product;