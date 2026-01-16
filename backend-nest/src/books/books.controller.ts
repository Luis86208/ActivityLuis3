import { Controller, Get, Post, Delete, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  async getBooks() {
    return this.booksService.findAll();
  }

  @Post()
  async createBook(@Body() body: any) {
      console.log('BODY:', body);
    if (!body.title || !body.author) {
      throw new HttpException(
        'Title and author are required',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.booksService.create(body);
  }

  @Delete(':id')
  async deleteBook(@Param('id') id: string) {
    return this.booksService.delete(Number(id));
  }
}
