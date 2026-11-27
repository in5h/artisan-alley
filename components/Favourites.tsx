"use client";
import {createContext,useContext,useState,type ReactNode} from 'react';
interface State {ids:string[];toggle:(id:string)=>void}
const Context=createContext<State|null>(null);
interface FavouritesProps {children:ReactNode}
export function Favourites({children}:FavouritesProps){const [ids,setIds]=useState<string[]>([]);function toggle(id:string){setIds(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])}return <Context.Provider value={{ids,toggle}}>{children}</Context.Provider>}
export function useFavourites(){const value=useContext(Context);if(!value)throw Error('Missing provider');return value}
