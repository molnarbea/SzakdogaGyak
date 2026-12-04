import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ProductType } from "../types/ProductType";
import { getProducts } from "../services/ProductService";

interface ProductContextType{
    productsList:ProductType[],
    load: boolean,
    error: string|null,
    refreshProducts: () => void
}

const ProductContext=createContext<ProductContextType|undefined>(undefined);

export function ProductProvider({children}:{children:ReactNode}){
    const [productsList,setProductsList]=useState<ProductType[]>([]);
    const [load,setLoad]=useState<boolean>(true);
    const [error,setError]=useState<string|null>(null);
    const [reloadKey,setReloadKey]=useState(0);

    useEffect(()=>{
        let isCurrent = true;
        setLoad(true);

        getProducts().then(data => {
            if (isCurrent) {
                setProductsList(data)
                setError(null)
            }
        })
        .catch(()=>{
            if (isCurrent) {
                setError("Nem sikerült betölteni az adatokat!");
            }
        })
        .finally(()=>{
            if (isCurrent) {
                setLoad(false)
            }
        })
        return () => {
            isCurrent = false;
        }
    },[reloadKey])

    const refreshProducts = () => setReloadKey(key => key + 1);

    return (
        <ProductContext.Provider value= {{productsList, load, error, refreshProducts}}>
            {children}
        </ProductContext.Provider>    
    )
}

export function useProductContext(){
    const context=useContext(ProductContext)
    if(context===undefined){
        throw new Error(
            "Csak a productsProvideren belül használható!"
        )
    }
    return context
}