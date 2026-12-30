import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service.js';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body: { title: string; author: string }) {
    const { title, author } = body ?? {};
    if (!title || !title.trim()) {
      throw new BadRequestException('title is required');
    }
    return this.itemsService.create(title, author ?? '');
  }
}