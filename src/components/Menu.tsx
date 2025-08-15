import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import type {Product} from "../utils/types.ts";
import {axiosRequest} from "../api/requests.ts";


const Menu = () => {

    const [data, setData] = useState<Product[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            localStorage.setItem("lastError", "You must be logged");
            navigate("/error");
        };
    }, [navigate]);

    const handleAllProducts = async () => {

        const response = await axiosRequest.get<Product[]>('/products');
        // console.log(response.data)
        return response.data;
    }

    const exitToLogin = () => {
        localStorage.clear();
        navigate('/login');
    }

    return (
        <div className={"products-container"}>
            <div className={"products left"}>
                <button
                    onClick={async () => {
                        setData(await handleAllProducts())
                    }}
                >Show All Products
                </button>
                <button
                    onClick={exitToLogin}
                >Exit
                </button>
            </div>
            <div className={"products right"}>
                {data.map((product) => (
                        <div key={product.id} className={"productCard"}>
                            <img className={"productImg"}
                                 src={product.image} alt={product.title}/>
                            <h4>{product.title}</h4>
                            <p>${product.price}</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default Menu;