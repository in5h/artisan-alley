import {prisma} from './prisma';
import {requireUser,HttpError,craftId,objectId} from './security';
import {z} from 'zod';
import {hash} from 'bcryptjs';
const registration=z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(254).transform(x=>x.toLowerCase()),password:z.string().min(8).max(72)});
export async function register(input:unknown){
 const v=registration.parse(input);if(await prisma.user.findUnique({where:{email:v.email}}))throw new HttpError(400,'Email already registered');
 try{return await prisma.user.create({data:{...v,password:await hash(v.password,12)},select:{id:true,email:true,name:true,role:true}})}
 catch(e){if((e as {code?:string}).code==='P2002')throw new HttpError(400,'Email already registered');throw e}
}
const craftSchema=z.object({name:z.string().trim().min(2).max(100),category:z.string().trim().min(1).max(60),price:z.coerce.number().int().positive().max(10000000),image:z.string().url().refine(x=>x.startsWith('https://')),description:z.string().trim().min(5).max(2000),sellerId:z.string().optional()});
export async function listCrafts(q='',category=''){return prisma.craft.findMany({where:{...(q?{name:{contains:q,mode:'insensitive' as const}}:{}),...(category?{category}:{})},orderBy:{name:'asc'}})}
export async function getCraft(id:string){const c=await prisma.craft.findUnique({where:{id:craftId.parse(id)}});if(!c)throw new HttpError(404,'Craft not found');return c}
export async function saveCraft(input:unknown,id?:string){
 const u=await requireUser(['ADMIN','ARTISAN']);const v=craftSchema.parse(input);const old=id?await getCraft(id):null;
 if(old&&u.role!=='ADMIN'&&old.sellerId!==u.profile?.id)throw new HttpError(403,'Not your craft');
 const sellerId=u.role==='ADMIN'?(v.sellerId||old?.sellerId):u.profile?.id;
 if(!sellerId||!await prisma.artisanProfile.findUnique({where:{id:sellerId}}))throw new HttpError(400,'Choose an artisan');
 await prisma.category.upsert({where:{id:v.category},create:{id:v.category},update:{}});
 const {sellerId:_ignored,...fields}=v;const data={...fields,sellerId};
 return id?prisma.craft.update({where:{id},data}):prisma.craft.create({data:{...data,id:crypto.randomUUID()}});
}
export async function deleteCraft(id:string){
 const u=await requireUser(['ADMIN','ARTISAN']);const c=await getCraft(id);
 if(u.role!=='ADMIN'&&c.sellerId!==u.profile?.id)throw new HttpError(403,'Not your craft');
 if(await prisma.customRequest.count({where:{craftId:id}}))throw new HttpError(400,'Craft has requests');
 await prisma.favourite.deleteMany({where:{craftId:id}});await prisma.craft.delete({where:{id}});return {ok:true};
}
export async function requests(){
 const u=await requireUser();
 return prisma.customRequest.findMany({where:u.role==='ADMIN'?{}:u.role==='ARTISAN'?{craft:{sellerId:u.profile?.id??'none'}}:{userId:u.id},include:{craft:true},orderBy:{createdAt:'desc'}});
}
export async function createRequest(input:unknown){
 const u=await requireUser(['USER']);const v=z.object({craftId,quantity:z.coerce.number().int().min(1).max(10)}).parse(input);
 await getCraft(v.craftId);return prisma.customRequest.create({data:{...v,userId:u.id}});
}
export async function changeRequest(id:string,input:unknown,remove=false){
 const u=await requireUser();const r=await prisma.customRequest.findUnique({where:{id:objectId.parse(id)},include:{craft:true}});
 if(!r)throw new HttpError(404,'Request not found');
 if((u.role==='USER'&&r.userId!==u.id)||(u.role==='ARTISAN'&&r.craft.sellerId!==u.profile?.id))throw new HttpError(403,'Not your request');
 if(remove){if(u.role==='ARTISAN'||(u.role==='USER'&&r.status!=='PENDING'))throw new HttpError(403,'Cannot delete request');await prisma.customRequest.delete({where:{id}});return {ok:true}}
 const v=z.object({status:z.enum(['PENDING','ACCEPTED','COMPLETED','CANCELLED']).optional(),quantity:z.coerce.number().int().min(1).max(10).optional()}).refine(x=>x.status!==undefined||x.quantity!==undefined).parse(input);
 if(u.role==='USER'&&(r.status!=='PENDING'||(v.status&&v.status!=='CANCELLED')))throw new HttpError(403,'Only pending requests can be edited or cancelled');
 if(u.role==='ARTISAN'&&v.quantity!==undefined)throw new HttpError(403,'Cannot change quantity');
 return prisma.customRequest.update({where:{id},data:v});
}
export async function favourites(){const u=await requireUser();return prisma.favourite.findMany({where:{userId:u.id},include:{craft:true}})}
export async function favourite(id:string,remove=false){
 const u=await requireUser();await getCraft(craftId.parse(id));
 if(remove){await prisma.favourite.deleteMany({where:{userId:u.id,craftId:id}});return {ok:true}}
 return prisma.favourite.upsert({where:{userId_craftId:{userId:u.id,craftId:id}},update:{},create:{userId:u.id,craftId:id}});
}
