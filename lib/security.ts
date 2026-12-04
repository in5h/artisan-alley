import {cache} from 'react';
import {auth} from '@/auth';
import {prisma} from './prisma';
import {NextResponse} from 'next/server';
import {redirect} from 'next/navigation';
import {z} from 'zod';
export class HttpError extends Error{constructor(public status:number,message:string){super(message)}}
export const current=cache(async function(){
 const s=await auth();
 return s?.user?.id?prisma.user.findUnique({where:{id:s.user.id},select:{id:true,email:true,name:true,role:true,profile:{select:{id:true}}}}):null;
});
export async function requireUser(roles?:string[]){
 const u=await current();if(!u)throw new HttpError(401,'Please log in');
 if(roles&&!roles.includes(u.role))throw new HttpError(403,'Access denied');
 return u;
}
export async function pageUser(roles?:string[]){
 const u=await current();if(!u)redirect('/login');
 if(roles&&!roles.includes(u.role))redirect('/dashboard');return u;
}
export function api(fn:()=>Promise<unknown>,status=200){
 return fn().then(data=>NextResponse.json(data,{status})).catch(e=>NextResponse.json({
  error:e instanceof HttpError?e.message:e instanceof z.ZodError?e.issues[0]?.message:e instanceof SyntaxError?'Invalid JSON':'Server error'
 },{status:e instanceof HttpError?e.status:e instanceof z.ZodError||e instanceof SyntaxError?400:500}));
}
export const objectId=z.string().regex(/^[a-f0-9]{24}$/i);
export const craftId=z.string().min(1).max(100);
