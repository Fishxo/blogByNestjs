import { Injectable } from '@nestjs/common';
import { error } from 'console';
import 'dotenv/config';
import {Pool} from 'pg';

@Injectable()
export class UsersService {
    private pool = new Pool({
        host:process.env.DB_HOST,
        port:process.env.DB_PORT,
        user:process.env.DB_USER,
        password:process.env.DB_PASS,
        database:process.env.DB_NAME

    })
    async testConnection(){
        try{
             //testing connection 
        const rs = await this.pool.query('SELECT NOW()')
        console.log(rs.rows)
        }catch(err){
            console.log('could not connect the database',err)
        }
    }

    //creating data to database
    async signup(name:string,email:string,password:string){
        const client = await this.pool.connect()
        //try catch
        try{
            const query = 'INSERT INTO "users" (name,email,password) VALUES($1,$2,$3) RETURNING *'
            const values = [name,email,password]
            const result = await client.query(query,values)

            return result.rows[0]
        }finally{
            client.release()
        }
    }
    //fetching the whole data
   async fetchingall(){
    const client = await this.pool.connect();
    //try 
    try{
        const result = await client.query('SELECT * FROM "users" ')
        return result.rows;
    }finally{
        client.release()
    }
   }
   //a login function 
   async login(email:string,password:string){
    const client = await this.pool.connect();
    try{
        const result = await client.query('SELECT * FROM "users" WHERE email =$1',[email])
        const user = result.rows[0]

        //making validation
        if(!user){
            return {error : 'user not found'}
        }if(user.password !== password){
            return {error : 'wrong password'}
        }
            return {message : 'login success',user}
        
    }finally{
        client.release();
    }

   }
   //update function
   async update(email:string, name?:string, password?:string){
    const client = await this.pool.connect()
    try{
    const result =await client.query('SELECT * FROM "users" WHERE email = $1',[email]);
    const user = result.rows[0]
    //validation
    if(!user){
        return {error:'user not found'}
    }
    //updading the new data if user putin or keep privouse
    const newName = name || user.name;
    const newPass = password || user.password

    const updateQuery = `
    UPDATE "users" 
    SET name=$1,password=$2
    WHERE email=$3
    RETURNING*
    `;
    const value = [newName ,newPass ,email]
    const res = await client.query(updateQuery,value)
    return {message:'user updated', user: res.rows[0]}
    }finally{
        client.release()
    }
   }
   //making delete function
   async delete(email:string){
    const client = await this.pool.connect()
    //try
    try{
        const result = await client.query('SELECT * FROM "users" where email=$1',[email])
        const user = result.rows[0]
        //validation
        if(!user){
            return {error:'user not found'}
        }
        //deleting the user
        await client.query('DELETE FROM "users" WHERE email = $1',[email])
        return {message:`user with ${email} deleted`}
    }finally{
        client.release
    }
}
   

}
