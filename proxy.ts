import {auth} from './auth';
import {NextResponse} from 'next/server';
export default auth(req=>{
 const p=req.nextUrl.pathname;const logged=!!req.auth;
 if(!logged&&!['/login','/register'].includes(p)){
  const url=new URL('/login',req.url);url.searchParams.set('callbackUrl',p+req.nextUrl.search);return NextResponse.redirect(url);
 }
 if(logged&&['/login','/register'].includes(p))return NextResponse.redirect(new URL('/dashboard',req.url));
 const role=(req.auth?.user as {role?:string}|undefined)?.role;
 if(logged&&p.startsWith('/admin')&&role!=='ADMIN')return NextResponse.redirect(new URL('/dashboard',req.url));
 if(logged&&p.startsWith('/artisan')&&role!=='ARTISAN'&&role!=='ADMIN')return NextResponse.redirect(new URL('/dashboard',req.url));
 return NextResponse.next();
});
export const config={matcher:['/dashboard/:path*','/admin/:path*','/artisan/:path*','/favourites/:path*','/request/:path*','/login','/register']};
