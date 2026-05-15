import { HttpException, HttpStatus } from '@nestjs/common';

export class ArticleNotFoundException extends HttpException {
  constructor(id: string) {
    super(`Статья с ID ${id} не найдена в системе InDzen`, HttpStatus.NOT_FOUND);
  }
}
