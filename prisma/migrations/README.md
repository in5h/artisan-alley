# MongoDB schema synchronization

Prisma ORM does not support SQL-style migrations for MongoDB. Run `npx prisma db push` to synchronize the schema. The course brief asks for `prisma migrate dev` and migration files while also requiring MongoDB; those two instructions conflict. Ask the instructor whether MongoDB `db push` is acceptable.
