import { useParams } from "react-router-dom";

function Productdetails() {
    const { id } = useParams();

    return (
        <div className="page">
            <h1>Product Details Component</h1>
            <h2>Product ID: {id}</h2>
        </div>
    );
}

export default Productdetails;