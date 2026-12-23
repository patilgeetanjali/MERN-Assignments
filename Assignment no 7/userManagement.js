const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

const db=mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_APPDB,
    connectionLimit:10,
    waitForConnections:true
})

async function getAllUsers(){
    try{
        const [rows]=await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err)
    {
        console.log("Error ",err)
    }
}

async function getUserById(id){
    try{
        const sql="SELECT * FROM users WHERE user_id=?"
        const [rows]=await db.execute(sql,[id])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR",err)
    }
}

async function getUserByEmail(email){
    try{
        const sql="SELECT * FROM users WHERE email=?"
        const [rows]=await db.execute(sql,[email])
        return rows[0] || null
    }
    catch(err)
    {
        console.log("ERROR",err)
    }
}

async function createUser(name,email,pass,phone,designation,role,status){
    try{
        const sql="INSERT INTO users(name,email,password,phone,designation,role,status) VALUES (?,?,?,?,?,?,?)"
        const [id]= await db.execute(sql,[name,email,pass,phone,designation,role,status])
        return id.insertId || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function updateUser(id,name,phone,designation){
    try{
        const sql="UPDATE users SET phone=? WHERE user_id=?"
        const [row]=await db.execute(sql,[phone,id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function updateUserStatus(id,status){
    try{
        const sql="UPDATE users SET status=? WHERE user_id=?"
        const [row]=await db.execute(sql,[status,id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function deleteUser(id){
    try{
        const sql="DELETE FROM users WHERE user_id=?"
        const [row]=await db.execute(sql,[id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function main(){
    try{
        const users=await getAllUsers()
        console.log(users)

        const id=3
        const row= await getUserById(id)
        if(row != null){
            console.log("Found: ",row)
        }else{
            console.log("User Not Found")
        }

        const email="staff4@gmail.com"
        const user=await getUserByEmail(email)
        if(user!=null){
            console.log("Found: ",user)
        }else{
            console.log("User not found")
        }

        const newid=await createUser("staff6","staff6@gmial.com","staff6@123","9876543216","Assistant Professor","staff","active")
        if(newid!=null){
            console.log("ID: ",newid)
        }else{
            console.log("Not inserted")
        }

        const update=await updateUser(8,"staff6","9876543218","Assistant Professor")
        if(update!=null){
            console.log("Updated rows: ",update.affectedRows)
        }else{
            console.log("Not Updated")
        }
        
        const updateStatus=await updateUserStatus(8,"inactive")
        if(updateStatus!=null){
            console.log("Updated rows: ",updateStatus.affectedRows)
        }else{
            console.log("Not Updated")
        }

        const del=await deleteUser(8)
        if(del!=null){
            console.log("Deleted rows: ",del.affectedRows)
        }else{
            console.log("Not Deleted")
        }
    }
    catch(err){
        console.log("ERROR ",err)
    }
    finally{
        await db.end()
    }
}

main()