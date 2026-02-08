import {useEffect, useState} from "react";
import axios from "axios";
import {Link} from "react-router";

export type ProductType = {
    _id: string;
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
    createdAt: string;
    updatedAt: string;
    __v: number;
};

export const BestSellers = () => {
    // useState - хук для хрнения потом перерендарится
    const [product, setProducts] = useState<ProductType[]>([]);
    // для запроса на сервер
    // при пустом массиве 1 раз
    useEffect(() => {
        axios.get("https://masterclass.kimitsu.it-incubator.io/api/products")
            .then((res) => {
                const product = res.data;
                setProducts(product)
            });
    }, []);

    return (
        <div className="bestSeller">
            <h2>Bestsellers</h2>
            <div className="cards">
                {product.map((pr) => {
                    // debugger
                    return (
                        <div className="card" key={pr.id}>
                            <img src={pr.image} alt="img"/>
                            <h4>{pr.title}</h4>
                            <p className="price">${pr.price}</p>
                            <Link to={`/product/${pr.id}`}>Show more</Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
