
import { Controller, Query,Get,Post ,Body,Put,Param,Delete,ParseIntPipe,} from "@nestjs/common"
import { CreateCatDto } from "./dto/ create-cat-dto"
import { UpdateCatDto } from "./dto/update-cat-dto"


import { CatService } from "./cat.service"

@Controller('cat')
export class CatController{
    constructor(private readonly CatService: CatService){}

    @Get()
    findAll(@Query('age') age?: number,@Query('name') name?: string, @Query('breed')breed?: string ){
        if (age || breed || name) {
      return `This action returns all cats filtered by age: ${age}, breed: ${breed}, name: ${name}`;
    }
    return this.CatService.getAllCats();
    }
    @Post()
    create(@Body() createCatDto: CreateCatDto) {
    return this.CatService.addCat(createCatDto);
  }
  

@Get(':id')
  getCatById(@Param('id', ParseIntPipe) id: number) {
    return this.CatService.getCatById(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCatDto: UpdateCatDto) {
    return this.CatService.updateCat(id, updateCatDto);
  }

  @Delete(':id')
  deleteCat(@Param('id', ParseIntPipe) id: number) {
    return this.CatService.deleteCat(id);
  }




}
