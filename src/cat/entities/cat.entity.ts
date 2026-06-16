import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IsNotEmpty, IsString,IsInt,Min,Max, validateOrReject } from 'class-validator'
@Entity()
export class Cat {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({nullable: false, length: 225})
  @IsString({message: "Name must be string"})
  @IsNotEmpty({message: "name is required!"})
  name!: string;

  @Column({nullable: false })
  @IsInt({message: "Age must be integer"})
  @Min(0,{message: "Age must be postive!"})
  @Max(20,{message: "Age not equals and greater 20!"})
  age!: number;

  @Column()
  breed!: string;
  
  
  @BeforeInsert()
  @BeforeUpdate()

  async validate(){
    await validateOrReject(this)
  }
}
