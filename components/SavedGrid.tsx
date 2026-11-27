"use client";
import {useFavourites} from './Favourites';import CraftCard from './CraftCard';import ActionLink from './ActionLink';import type {Craft} from '@/data/crafts';
interface SavedGridProps {items:Craft[]}
export default function SavedGrid({items}:SavedGridProps){const {ids}=useFavourites();return ids.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.filter(x=>ids.includes(x.id)).map(x=><CraftCard key={x.id} craft={x}/>)}</div>:<div className="space-y-4"><p>No favourites yet.</p><ActionLink href="/crafts" label="Explore crafts"/></div>}
