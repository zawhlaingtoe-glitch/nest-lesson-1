import{ IsOptional,IsInt, IsString, IsEmpty, MinLength, MaxLength ,Min,Max, IsNotEmpty} from "class-validator"
export class CreateCatDto{
@IsInt({message : "Id must be integer"})
@IsOptional()
id!: number

@IsString({message: "Name must be string"})
@IsEmpty({message: "Name must be required!"})
@MinLength(3,{message: "Name must be long 3 character"})
@MaxLength(30, {message: "Name cannot be more than 30 characters!"})
name!: string


@IsInt({message: "Age must be integer"})
@IsEmpty({message: "Age must br required "})
@Min(0,{message: "Age cannot be negative"})
@Max(80,{message: "Age cannot be more than 80"})
age!: number


@IsString({message: "Breed must ebe string"})
@IsNotEmpty({message: "Breed must be required!"})
breed!: string

}