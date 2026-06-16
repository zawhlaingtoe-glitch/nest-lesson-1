# Database Fix Notes

This note explains what was fixed to make the NestJS app connect to MySQL and create/use the `cat` table.

## Problem

The app had TypeORM installed and database settings in `AppModule`, but TypeORM did not know about the `Cat` entity.

Because of this line:

```ts
entities: [],
```

TypeORM connected to the database, but it had no entity class to convert into a table. So it could not create the `cat` table.

Also, the `CatService` was still using a local in-memory array instead of using the database.

## What I Fixed

## 1. Registered the Cat entity with TypeORM

File:

```txt
src/app.module.ts
```

I changed:

```ts
entities: [],
```

to:

```ts
entities: [Cat],
```

Why:

TypeORM only creates tables for entities it knows about. By adding `Cat`, TypeORM can create the `cat` table when `synchronize: true` is enabled.

## 2. Added TypeORM repository support to CatModule

File:

```txt
src/cat/cat.module.ts
```

I added:

```ts
TypeOrmModule.forFeature([Cat])
```

Why:

This makes the `Cat` repository available inside `CatService`. Without this, NestJS cannot inject the database repository.

## 3. Updated the Cat entity

File:

```txt
src/cat/entities/cat.entity.ts
```

The entity now has:

```ts
id
name
age
breed
```

Why:

Your DTO already used `age`, but the database entity did not have an `age` column. The entity and DTO should match so the table has the correct columns.

## 4. Changed CatService to use MySQL instead of an array

File:

```txt
src/cat/cat.service.ts
```

Before, the service stored cats in this local array:

```ts
private readonly cats = [...]
```

Now it uses:

```ts
@InjectRepository(Cat)
private readonly catRepository: Repository<Cat>
```

Why:

The local array disappears every time the server restarts. A repository saves and reads data from MySQL.

The service methods now use database actions:

```ts
find()
findOne()
create()
save()
merge()
delete()
```

## 5. Fixed update DTO usage in the controller

File:

```txt
src/cat/cat.controller.ts
```

The update endpoint now uses `UpdateCatDto` instead of `CreateCatDto`.

Why:

When updating a cat, you should be allowed to update only some fields. `UpdateCatDto` is made for partial updates.

## 6. Fixed validation in CreateCatDto

File:

```txt
src/cat/dto/ create-cat-dto.ts
```

I changed `@IsEmpty()` to `@IsNotEmpty()` for required fields.

Why:

`@IsEmpty()` means the value must be empty. That was the opposite of what you wanted.

For example, this would reject a normal name:

```json
{
  "name": "Milo"
}
```

Now `name`, `age`, and `breed` can be submitted correctly.

## 7. Fixed the unit tests

Files:

```txt
src/cat/cat.controller.spec.ts
src/cat/cat.service.spec.ts
```

Why:

After changing the service to use a database repository, the tests needed mock providers. Without mocks, NestJS could not create `CatService` during tests.

## Verification

These commands passed:

```bash
npm run build
npm test -- --runInBand
```

I also verified MySQL has the table:

```txt
Database: nestt3pm
Table: cat
Columns: id, name, age, breed
```

## Important Note

The app connected to MySQL successfully, but port `3000` was already being used by another process.

To run the app on another port:

```bash
PORT=3001 npm run start
```

Then you can test:

```http
GET http://localhost:3001/cat
POST http://localhost:3001/cat
```

Example POST body:

```json
{
  "name": "Milo",
  "age": 2,
  "breed": "Myanmar"
}
```
