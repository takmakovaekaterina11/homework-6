import { Injectable } from '@nestjs/common';

export interface Item {
  id: number;
  title: string;
  author: string;
}

@Injectable()
export class ItemsService {
  private items: Item[] = [];
  private nextId = 1;

  findAll(): Item[] {
    return this.items;
  }

  create(title: string, author: string): Item {
    const item: Item = { id: this.nextId++, title, author };
    this.items.push(item);
    return item;
  }
}