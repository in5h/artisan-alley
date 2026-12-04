import {prisma} from '../lib/prisma';
import {crafts,sellers} from '../data/crafts';
import {hash} from 'bcryptjs';
async function main(){
 for(const [email,name,role,password] of [['admin@test.com','Admin','ADMIN','Admin@123'],['user@test.com','Customer','USER','User@123']] as const){
  await prisma.user.upsert({where:{email},update:{},create:{email,name,role,password:await hash(password,12)}});
 }
 for(const seller of sellers){
  const email=seller.id+'@test.com';
  const user=await prisma.user.upsert({where:{email},update:{},create:{email,name:seller.name,role:'ARTISAN',password:await hash('Artisan@123',12)}});
  await prisma.artisanProfile.upsert({where:{id:seller.id},update:{name:seller.name,bio:seller.bio,city:seller.city},create:{...seller,userId:user.id}});
 }
 for(const id of new Set(crafts.map(x=>x.category))) await prisma.category.upsert({where:{id},update:{},create:{id}});
 for(const craft of crafts) await prisma.craft.upsert({where:{id:craft.id},update:{},create:craft});
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>prisma.$disconnect());
