import { HttpException, Injectable } from '@nestjs/common';
import { User } from 'src/generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){}

    async findAll():Promise<User[]>{
            
         return this.prisma.user.findMany()
    }

}
