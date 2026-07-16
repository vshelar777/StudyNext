import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { exists } from 'fs';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { UserModule } from './user.module';
import { retry } from 'rxjs';
import { RegisterDTO } from '../auth/dto/registerUser.dto';

@Injectable()
export class UserService {
  /**
   *
   */
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerUserdto: RegisterDTO) {
    /*
        1. check is email exists
        2.password hash 
        3.store user into db
        4.generate jwt token
        5.send token in response
        */
    try {
      await this.userModel.create({
        fname: registerUserdto.fname,
        lname: registerUserdto.lname,
        email: registerUserdto.email,
        password: registerUserdto.password,
        phone: registerUserdto.phone,
        address: registerUserdto.address,
        city: registerUserdto.city
      });
    } catch (err : unknown) {
      console.log(err);
      const e = err as {code ? : number}
      if (e.code === 11000) {
        throw new ConflictException('Email ID Already Exisits');
      }
      throw err;
    }

    return { message: 'user created succefully' };
  }

 async findOne(email: string): Promise<UserDocument | null> {
  console.log(email);
  const user = await this.userModel.findOne({email : email }).exec();
  
  return user;
}

 async getUserById(id: string): Promise<UserDocument | null> {
  const user = await this.userModel.findOne({_id : id }).exec();  
  return user;
}

}
