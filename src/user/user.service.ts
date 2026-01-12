import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {

  constructor(@InjectRepository(User) private readonly userRepository:Repository<User>){}

  async create(createUserDto: CreateUserDto) {
    
    const hashedPassword = await bcrypt.hash(createUserDto.password,10)
    //const isPasswordValid = await bcrypt.compare(password, user.password);
    const user=this.userRepository.create({
      ...createUserDto,
      password:hashedPassword
    })
    
    await this.userRepository.save(user)
    return user;
  }

  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOneBy({id})
    if(!user) throw new NotFoundException("User not found")
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const checkUser = await this.userRepository.findOneBy({ id });
    if (!checkUser) {
      throw new NotFoundException('User not found');
    }
    let hashedPassword=checkUser.password;
    if(updateUserDto.password){
      hashedPassword = await bcrypt.hash(updateUserDto.password,10)
    }
    
    const user= await this.userRepository.preload({
      id,
      ...updateUserDto,
      password:hashedPassword
    })

    if (!user) {
      throw new NotFoundException('User not updated');
    }

    return this.userRepository.save(user);
  }

  async remove(id: number) {
    const checkUser = await this.userRepository.findOneBy({ id });
    if (!checkUser) {
      throw new NotFoundException('User not found');
    }
    await this.userRepository.remove(checkUser)
    return {message:"User deleted"};
  }
}




/*

// CREATE / WRITE
const userEntity = repository.create(dto);          // DTO -> Entity mapping qiladi, DB ga yozmaydi
await repository.save(userEntity);                  // Insert yoki update qiladi, DB ga yozadi
await repository.insert(dto);                       // Tez insert, lifecycle hook ishlamaydi
await repository.update(id, dto);                  // ID yoki condition bo‘yicha update
await repository.upsert(dto, ['email']);           // Insert yoki update (Postgres/MySQL 8+)
const preloadedUser = await repository.preload({ id, ...dto }); // Update qilish uchun entityni tayyorlaydi
repository.merge(userEntity, dto);                 // Entity ustiga fieldlarni qo‘shadi

// READ / TEKSHIRISH
const oneUserByEmail = await repository.findOneBy({ email: dto.email });                // Shart bo‘yicha 1ta entity
const oneUserWithRelations = await repository.findOne({ where: { email: dto.email }, relations: ['posts'] }); // Filter + relations bilan 1ta entity
const activeUsers = await repository.findBy({ isActive: true });                        // Filter bilan list
const allUsers = await repository.find();                                               // Hammasini list bilan
const emailExists = await repository.exist({ where: { email: dto.email } });           // Boolean qaytaradi, faqat bor-yo‘qligini tekshiradi
const adminCount = await repository.countBy({ role: 'admin' });                        // Filter bilan count
const totalCount = await repository.count();                                           // Hammasini count

// DELETE / O‘CHIRISH
await repository.delete(id);          // ID yoki condition bo‘yicha o‘chiradi
await repository.softDelete(id);      // DeletedAt bilan o‘chiradi
await repository.restore(id);         // Soft deleted entity ni tiklaydi
await repository.clear();             // Hammasini o‘chiradi

// RAW QUERY / TRANSACTION
const rawUsers = await repository.query('SELECT * FROM user'); // Raw SQL query ishlatish
await repository.manager.save(userEntity);                     // Transaction ichida ishlash




























// CREATE / WRITE
repository.create(dto)           // DTO -> Entity mapping qiladi, DB ga yozmaydi
await repository.save(entity)    // Insert yoki update qiladi, DB ga yozadi
await repository.insert(dto)     // Tez insert, lifecycle hook ishlamaydi
await repository.update(id, dto) // ID yoki condition bo‘yicha update
await repository.upsert(dto, ['email']) // Insert yoki update (Postgres/MySQL 8+)
await repository.preload({ id, ...dto }) // Update qilish uchun entityni tayyorlaydi
repository.merge(entity, dto)    // Entity ustiga fieldlarni qo‘shadi

// READ / TEKSHIRISH
await repository.findOneBy({ email })    // Shart bo‘yicha 1ta entity
await repository.findOne({ where: { email }, relations: ['posts'] }) // Filter + relations bilan 1ta entity
await repository.findBy({ isActive: true }) // Filter bilan list
await repository.find()                    // Hammasini list bilan
await repository.exist({ where: { email } }) // Boolean qaytaradi, faqat bor-yo‘qligini tekshiradi
await repository.countBy({ role: 'admin' }) // Filter bilan count
await repository.count()                     // Hammasini count

// DELETE / O‘CHIRISH
await repository.delete(id)          // ID yoki condition bo‘yicha o‘chiradi
await repository.softDelete(id)      // DeletedAt bilan o‘chiradi
await repository.restore(id)         // Soft deleted entity ni tiklaydi
await repository.clear()             // Hammasini o‘chiradi

// RAW QUERY / TRANSACTION
await repository.query('SELECT * FROM user') // Raw SQL query ishlatish
await repository.manager.save(entity)        // Transaction ichida ishlash

*/
