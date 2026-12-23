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

async function getAllModules(){
    try{
        const [rows]=await db.execute("SELECT * FROM modules")
        return rows
    }
    catch(err)
    {
        console.log("Error ",err)
    }
}

async function getModuleById(id){
    try{
        const sql="SELECT * FROM modules WHERE module_id=?"
        const [rows]=await db.execute(sql,[id])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR",err)
    }
}

async function getModuleByCourse(course){
    try{
        const sql="SELECT * FROM modules WHERE course_id=?"
        const [rows]=await db.execute(sql,[course])
        return rows || null
    }
    catch(err)
    {
        console.log("ERROR",err)
    }
}

async function createModule(mId,name,description,hours,status){
    try{
        const sql="INSERT INTO modules(course_id,module_name,description,planned_hours,status) VALUES (?,?,?,?,?)"
        const [id]= await db.execute(sql,[mId,name,description,hours,status])
        return id.insertId || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function updateModule(id,name,description,hours){
    try{
        const sql="UPDATE modules SET planned_hours=? WHERE module_id=?"
        const [row]=await db.execute(sql,[hours,id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function updateModuleStatus(id,status){
    try{
        const sql="UPDATE modules SET status=? WHERE module_id=?"
        const [row]=await db.execute(sql,[status,id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function deleteModule(id){
    try{
        const sql="DELETE FROM modules WHERE module_id=?"
        const [row]=await db.execute(sql,[id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function main(){
    try{
        const users=await getAllModules()
        console.log(users)

        const id=3
        const row= await getModuleById(id)
        if(row != null){
            console.log("Found: ",row)
        }else{
            console.log("User Not Found")
        }

        const courseId=3
        const module=await getModuleByCourse(courseId)
        if(module!=null){
            console.log("Found: ",module)
        }else{
            console.log("User not found")
        }

        const newid=await createModule(1,"C Programming","Advance C programming", 20,"completed")
        if(newid!=null){
            console.log("ID: ",newid)
        }else{
            console.log("Not inserted")
        }

        const update=await updateModule(6,"C Programming","Advance C programming",30)
        if(update!=null){
            console.log("Updated rows: ",update.affectedRows)
        }else{
            console.log("Not Updated")
        }
        
        const updateStatus=await updateModuleStatus(6,"ongoing")
        if(updateStatus!=null){
            console.log("Updated rows: ",updateStatus.affectedRows)
        }else{
            console.log("Not Updated")
        }

        const del=await deleteModule(6)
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