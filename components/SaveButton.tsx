import {saveFavouriteAction} from '@/app/actions';
export default function SaveButton({id}:{id:string}){return <form action={saveFavouriteAction}><input type="hidden" name="craftId" value={id}/><button className="border border-stone-300 rounded-lg px-3 py-2 text-sm">♡ Save</button></form>}
