import { IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateCatDto {
  @IsInt({ message: 'Id must be integer' })
  @IsOptional()
  id?: number;

  @IsString({ message: 'Name must be string' })
  @IsNotEmpty({ message: 'Name must be required!' })
  @MinLength(3, { message: 'Name must be long 3 character' })
  @MaxLength(30, { message: 'Name cannot be more than 30 characters!' })
  name!: string;

  @IsInt({ message: 'Age must be integer' })
  @IsNotEmpty({ message: 'Age must be required' })
  @Min(0, { message: 'Age cannot be negative' })
  @Max(80, { message: 'Age cannot be more than 80' })
  age!: number;

  @IsString({ message: 'Breed must be string' })
  @IsNotEmpty({ message: 'Breed must be required!' })
  breed!: string;
}
