import { UpdateCatDto } from './dto/update-cat-dto';
import { CreateCatDto } from './dto/ create-cat-dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {

    

   
    private readonly cats : {id: number,name: string, age: number, breed: string}[] = [{id: 1, name: "Yellow",age: 2, breed: "Myanmar"},
        {id: 2, name: "Green",age: 3, breed: "Thiland"},{id: 3, name: "White",age: 3, breed: "Singapore"}
    ]

    getAllCat(){
        return this.cats
    }

    getCatById(id:number){
        const foundCat = this.cats.find(cat => cat.id  === id)
        if(foundCat){
            return "Found Cat"
        }else {
            return " Not found Cat"
        }
    }

    addCat(CreateCatDto: CreateCatDto){
        const lastId = this.cats.length+1;
        this.cats.push({...CreateCatDto,id: lastId})
    }
    

    updateCat(id: number,UpdateCatDto: CreateCatDto){
        const catIndex = this.cats.findIndex(cat => cat.id === id)
        if(catIndex !== -1){
            return this.cats[catIndex] = {...this.cats[catIndex], ...UpdateCatDto}
        }else {
            return "not found!"
        }
    }
deleteCat(id:number){
    const catIndex = this.cats.findIndex( cat => cat.id ===id)
    if(catIndex !== -1){
        return this.cats.splice(catIndex,1)
    }else {
       return "Not found"
    }
}
}
