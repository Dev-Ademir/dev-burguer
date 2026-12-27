import { useEffect, useState } from "react";
import { api } from "../../services/api"

export function CategoryCarossel() {
    const [category, setCategory] = useState([]);

    useEffect(() =>{
        async function loadCategory(){
            const response = await api.get("/category");
            console.log(response)
        }
        loadCategory();
    }, []);

    return (
        <div>
            <h1>Ok</h1>
        </div>
    );
}