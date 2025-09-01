

# Drizzle + MySQL Setup Guide \:rocket:

## *Quickstart for Node.js Projects*

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green?logo=node.js)](https://nodejs.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-blue?logo=typescript)](https://orm.drizzle.team/)
[![MySQL](https://img.shields.io/badge/MySQL-Database-orange?logo=mysql)](https://www.mysql.com/)

This guide helps you set up **Drizzle ORM with MySQL** in a Node.js project.

---

## Features \:sparkles:

* Simple, schema-first ORM for Node.js
* Built-in migrations with **drizzle-kit**
* Type-safe CRUD operations
* Easy environment variable setup

---

## Installation \:zap:

### 1. Initialize project

```sh
npm init -y
```

### 2. Install dependencies

```sh
npm i drizzle-orm mysql2
npm i -D drizzle-kit
```

---

## Configuration \:wrench:

### 1. Setup `.env`

```env
DATABASE_URL="mysql://username:password@localhost:3306/dbname"
```

### 2. Connect to database

```ts
import { drizzle } from "drizzle-orm/mysql2";

export const db = drizzle(process.env.DATABASE_URL);
```
### This documentation was based on an older setup. If you directly use:

```ts
import { drizzle } from "drizzle-orm/mysql2";
export const db = drizzle(process.env.DATABASE_URL);
```
**You’ll get an error like:**
TypeError: Cannot read properties of undefined (reading 'promise')

### Correct Fix: 
**Use mysql2/promise to create a pool and pass it to Drizzle.**

```ts
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
});
export const db = drizzle(pool);
```


### 3. Drizzle config

```ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./drizzle/schema.js",
  dialect: "mysql",
  dbCredentials: { url: process.env.DATABASE_URL },
});
```

---

## Database Migrations \:file\_cabinet:

* Generate migrations

```sh
npx drizzle-kit generate:mysql
```

* Push schema

```sh
npx drizzle-kit push:mysql
```

---

## CRUD Operations \:hammer\_and\_pick:

### Insert

```ts
db.insert(usersTable).values({ name: "Alice", age: 25 });
```

### Read

```ts
db.select().from(usersTable);
```

### Update

```ts
db.update(usersTable).set({ name: "Bob" });
```

### Delete

```ts
db.delete(usersTable).where(eq(usersTable.email, "test@mail.com"));
```

---

## Tech Stack \:gear:

* [Node.js](https://nodejs.org/) – JavaScript runtime
* [Drizzle ORM](https://orm.drizzle.team/) – Type-safe ORM
* [MySQL](https://www.mysql.com/) – Relational database

---

## Troubleshooting \:hammer\_and\_wrench:

* If migrations fail, reset them:

```sh
npx drizzle-kit drop
```

* Make sure `.env` has the correct **DATABASE\_URL**


---
