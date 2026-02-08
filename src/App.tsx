import './App.css'
import {Header} from './Header'
import {BestSellers} from "./BestSellers.tsx";
import {Route, Routes} from "react-router";
import {Product} from "./Product.tsx";

function App() {
    return (
        <div className={'appContainer'}>
            <Header/>
            <hr/>
            <Routes>
                <Route path="/" element={<BestSellers/>}/>
                <Route path="/product/:productId" element={<Product/>}/>
            </Routes>
        </div>
    );
}

export default App;