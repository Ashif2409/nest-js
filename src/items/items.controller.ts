import { Body, Controller, Delete, Get, Param, Post, Put, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ItemsService } from './items.service';
// import type { Item } from './interface/items.interface';
import { Item } from './schema/item.schema';

@Controller('items')
export class ItemsController {
    constructor(private readonly itemsService: ItemsService) { }
    @Get()
    findAll(): Promise<Item[]> {
        return this.itemsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<Item | null> {
        return this.itemsService.findOne(id);
    }

    @Post()
    create(@Body() createItem: Item): Promise<Item> {
        return this.itemsService.createItem(createItem);
    }

    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateItem: Partial<Item>,
    ): Promise<Item | string> {
        const updatedItem = await this.itemsService.updateItem(id, updateItem);

        if (updatedItem) {
            return updatedItem;
        }

        return 'Item not found';
    }


    @Delete(':id')
    delete(@Param('id') id: string): Promise<Item[]> {
        return this.itemsService.deleteItem(id);
    }


}
