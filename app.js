import { db } from "./config/db.js";
import { usersTable } from "./drizzle/schema.js";

const main = async () => {

    //insert 
    const insertUser = await db.insert(usersTable).values({
        name:"hritik", age:"25", email:"negir@gmail.com"
    })
    
    //insert many 
    const insertMultiple = await db.insert(usersTable).values([
        {name:"ritwik", age:"22", email:"rkn@gmail.com"},
        {name:"akshaj", age:"24", email:"akshaj@gmail.com"},
        {name:"arun", age:"27", email:"arun@gmail.com"},
    ])

    //read
    const user =await db.select().from(usersTable);

    //read with condition
    const specificUser =await db.select().from(usersTable).where({
        email:"rkn@gmail.com"
    });

    //update
    const updatedUser = await db
    .update(usersTable)
    .set({name:"ritesh"})
    .where({email:"ritesh@gmail.com"})

    //recommended update user
    const reommendedUpdatedUser = await db.update(usersTable)
    .set({name:"nitesh"})
    .where(eq(usersTable.email, "nitesh@gmail.com"))


    //delete user
    await db.delete(usersTable).where({email:"ritik@gmail.com"})
}

main().catch((error)=>{
    console.log(error);
})