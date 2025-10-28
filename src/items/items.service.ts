import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Item, ItemDocument } from './schema/item.schema';
import { Model } from 'mongoose';

@Injectable()
export class ItemsService {
    
    constructor(@InjectModel(Item.name) private items:Model<ItemDocument>) { }
    findAll(): Promise<Item[]> {
        return this.items.find().exec();
    };

    findOne(id: string): Promise<Item | null> {
        return this.items.findById(id).exec();
    };

    createItem(item: Item): Promise<Item> {
        const newItem=new this.items(item);
       return  newItem.save();
    }

    async updateItem(id: string, updatedItem: Partial<Item>): Promise<Item | null> {
    const item = await this.items.findById(id).exec();

    if (!item) {
        return null; // item not found
    }

    Object.assign(item, updatedItem); // merge updated fields
    return item.save(); // save changes to DB
}


    async deleteItem(id: string): Promise<Item[]> {
       await this.items.findByIdAndDelete(id).exec();
       return this.items.find().exec();
    }

}
