
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { BookQueryDto } from './dto/book-query.dto.js';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  // CREATE BOOK
  async create(dto: CreateBookDto) {
    const existingBook = await this.prisma.book.findUnique({
      where: { isbn: dto.isbn },
    });

    if (existingBook) {
      throw new ConflictException('A book with this ISBN already exists');
    }

    const genre = await this.prisma.genre.findUnique({
      where: { id: dto.genreId },
    });

    if (!genre) {
      throw new NotFoundException('Genre not found');
    }

    const totalCopies = dto.totalCopies ?? 1;

    return this.prisma.book.create({
      data: {
        ...dto,
        totalCopies,
        availableCopies: totalCopies,
      },
      include: { genre: true },
    });
  }

  // GET ALL BOOKS WITH SEARCH, FILTERING AND PAGINATION
  async findAll(query: BookQueryDto) {
    const { search, genreId, page = 1, limit = 10 } = query;

    const where: any = {};

    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          author: {
            contains: search,
            mode: 'insensitive',
          },
        },
      ];
    }

    if (genreId) {
      where.genreId = genreId;
    }

    const skip = (page - 1) * limit;

    const [books, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        include: { genre: true },
        skip,
        take: limit,
        orderBy: { id: 'asc' },
      }),

      this.prisma.book.count({ where }),
    ]);

    return {
      data: books,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // GET ONE BOOK
  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true },
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  // UPDATE BOOK
  async update(id: number, dto: UpdateBookDto) {
    await this.findOne(id);

    if (dto.genreId !== undefined) {
      const genre = await this.prisma.genre.findUnique({
        where: { id: dto.genreId },
      });

      if (!genre) {
        throw new NotFoundException('Genre not found');
      }
    }

    if (dto.isbn) {
      const existingBook = await this.prisma.book.findUnique({
        where: { isbn: dto.isbn },
      });

      if (existingBook && existingBook.id !== id) {
        throw new ConflictException('A book with this ISBN already exists');
      }
    }

    return this.prisma.book.update({
      where: { id },
      data: dto,
      include: { genre: true },
    });
  }

  // DELETE BOOK
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.book.delete({
      where: { id },
    });
  }
}
