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

async function getAllCourses(){
    try{
        const sql="SELECT * FROM courses"
        const [row]=await db.execute(sql)
        return row
    }catch(err){
        console.log("ERROR ",err)
    }
}

async function getCourseById(id){
    try{
        const sql="SELECT * FROM courses WHERE course_id=?"
        const [rows]=await db.execute(sql,[id])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR",err)
    }
}

async function createCourse(name,description,sDate,eDate,hours,status){
    try{
        const sql="INSERT INTO courses(course_name,description,start_date,end_date,total_planned_hours,status) VALUES (?,?,?,?,?,?)"
        const [id]= await db.execute(sql,[name,description,sDate,eDate,hours,status])
        return id.insertId || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function updateCourse(id,name,description,sDate,eDate,hours){
    try{
        const sql="UPDATE courses SET end_date=? WHERE course_id=?"
        const [row]=await db.execute(sql,[eDate,id])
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

async function updateCourseStatus(id,status){
    try{
        const sql="UPDATE courses SET status=? WHERE course_id=?"
        const [row]=await db.execute(sql,[status,id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function deleteCourse(id){
    try{
        const sql="DELETE FROM courses WHERE course_id=?"
        const [row]=await db.execute(sql,[id])
        return row || null
    }catch(err){
        console.log("ERROR",err)
    }
}

async function getCourseByStatus(status){
    try{
        const sql="SELECT * FROM courses WHERE status=?"
        const [rows]=await db.execute(sql,[status])
        return rows || null
    }
    catch(err){
        console.log("ERROR",err)
    }
}

async function main(){
    try{
        const row=await getAllCourses()
        console.log(row)

        const id=3
        const course= await getCourseById(id)
        if(course != null){
            console.log("Found: ",course)
        }else{
            console.log("Course Not Found")
        }

        const newid=await createCourse("MERN","Internship","2026-12-14","2027-01-08",70,"ongoing")
        if(newid!=null){
            console.log("ID: ",newid)
        }else{
            console.log("Not inserted")
        }

        const update=await updateCourse(6,"MERN","Internship","2026-12-14","2027-01-15",70)
        if(update!=null){
            console.log("Updated rows: ",update.affectedRows)
        }else{
            console.log("Not Updated")
        }

        const updateStatus=await updateCourseStatus(6,"completed")
        if(updateStatus!=null){
            console.log("Updated rows: ",updateStatus.affectedRows)
        }else{
            console.log("Not Updated")
        }

        const del=await deleteCourse(6)
        if(del!=null){
            console.log("Deleted rows: ",del.affectedRows)
        }else{
            console.log("Not Deleted")
        }

        const status="ongoing"
        const courseStatus= await getCourseByStatus(status)
        if(courseStatus != null){
            console.log("Found: ",courseStatus)
        }else{
            console.log("Course Not Found")
        }

    }catch(err){
        console.log("ERROR ",err)
    }finally{
        await db.end()
    }
}

main()