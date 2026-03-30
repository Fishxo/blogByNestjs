import { Body, Controller,Post,Get,  } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    //getting the sigin api
    constructor( private usersService:UsersService){}
    @Post('sigin')
    async  signup(@Body() body:{name:string,email:string,password:string}) {
        return this.usersService.signup(body.name,body.email,body.password)
    }
    //fetching the whole user
    @Get('getall')
    async fetchall(){
        return this.usersService.fetchingall()
    }
    //update the user information
    @Post('login')
    async login(@Body() body: {email: string,password: string}){
        return this.usersService.login(body.email,body.password)
    }

    //making an update 
    @Post('updateUser')
    async update(@Body() body:{email:string}){
        return this.usersService.update(body.email)
    }
    //making deleteing user
    @Post('delete')
    async delete(@Body()  body:{email:string}){
        return this.usersService.delete(body.email)
    }
}

