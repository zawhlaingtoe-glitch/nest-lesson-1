import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cat } from './entities/cat.entity';
import { UpdateCatDto } from './dto/update-cat-dto';
import { CreateCatDto } from './dto/ create-cat-dto'

@Injectable()
export class CatService {
  constructor(
    @InjectRepository(Cat)
    private readonly catRepository: Repository<Cat>,
  ) {}

  async getAllCats() {
    return await this.catRepository.find();
  }

  async getCatById(id: number) {
    const foundCat = await this.catRepository.findOne({ where: { id: id } });
    if (!foundCat) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }
    return foundCat;
  }

  async addCat(createCatDto: CreateCatDto) {
    const newCat = this.catRepository.create(createCatDto);
    return await this.catRepository.save(newCat);
  }

  async updateCat(id: number, updateCatDto: UpdateCatDto) {
    const cat = await this.catRepository.findOne({ where: { id: id } });
    if (!cat) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }
    await this.catRepository.update(id, updateCatDto);
    return await this.catRepository.findOne({ where: { id: id } });
  }

  async deleteCat(id: number) {
    const cat = await this.catRepository.findOne({ where: { id: id } });
    if (!cat) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }
    return await this.catRepository.delete(id);
  }
}