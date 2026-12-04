"use server";
import {signIn,signOut} from '@/auth';import {AuthError} from 'next-auth';import {redirect} from 'next/navigation';import {revalidatePath} from 'next/cache';import * as op from '@/lib/operations';import {HttpError} from '@/lib/security';import {z} from 'zod';
export type State={message:string;ok?:boolean};
function failure(e:unknown):State{return {message:e instanceof HttpError?e.message:e instanceof z.ZodError?e.issues[0]?.message??'Invalid input':'Unable to complete operation'}}
export async function registerAction(_:State,f:FormData):Promise<State>{try{await op.register(Object.fromEntries(f))}catch(e){return failure(e)}redirect('/login')}
export async function loginAction(_:State,f:FormData):Promise<State>{
 const email=String(f.get('email')??'');const password=String(f.get('password')??'');
 if(!email||!password)return {message:'Enter email and password'};
 const cb=String(f.get('callbackUrl')??'/dashboard');
 try{await signIn('credentials',{email,password,redirectTo:cb.startsWith('/')&&!cb.startsWith('//')&&!cb.includes('\\')?cb:'/dashboard'})}
 catch(e){if(e instanceof AuthError)return {message:'Incorrect email or password'};throw e}
 return {message:''};
}
export async function logoutAction(){await signOut({redirectTo:'/'})}
export async function requestAction(_:State,f:FormData):Promise<State>{try{await op.createRequest(Object.fromEntries(f));revalidatePath('/dashboard');return {message:'Request submitted',ok:true}}catch(e){return failure(e)}}
export async function craftAction(_:State,f:FormData):Promise<State>{try{const id=String(f.get('id')??'');await op.saveCraft(Object.fromEntries(f),id||undefined);revalidatePath('/');revalidatePath('/crafts');revalidatePath('/admin');revalidatePath('/artisan');return {message:'Craft saved',ok:true}}catch(e){return failure(e)}}
export async function deleteCraftAction(_:State,f:FormData):Promise<State>{try{await op.deleteCraft(String(f.get('id')));revalidatePath('/');revalidatePath('/crafts');revalidatePath('/admin');revalidatePath('/artisan');return {message:'Craft deleted',ok:true}}catch(e){return failure(e)}}
export async function requestStatusAction(_:State,f:FormData):Promise<State>{
 try{const id=String(f.get('id'));if(f.get('remove'))await op.changeRequest(id,{},true);
 else await op.changeRequest(id,{...(f.get('status')?{status:f.get('status')}:{}),...(f.get('quantity')?{quantity:f.get('quantity')}:{})});
 revalidatePath('/dashboard');revalidatePath('/admin');revalidatePath('/artisan');return {message:'Request updated',ok:true}}
 catch(e){return failure(e)}
}

export async function saveFavouriteAction(f:FormData){
 const {current}=await import('@/lib/security');
 if(!await current())redirect('/login?callbackUrl=/favourites');
 await op.favourite(String(f.get('craftId')??''));revalidatePath('/favourites');
}
export async function removeFavouriteAction(f:FormData){
 const {current}=await import('@/lib/security');
 if(!await current())redirect('/login?callbackUrl=/favourites');
 await op.favourite(String(f.get('craftId')??''),true);revalidatePath('/favourites');
}
