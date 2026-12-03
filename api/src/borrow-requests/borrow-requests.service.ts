
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { BorrowStatus } from './borrow-status.js';
import { calculateFine } from './fine-calculator.js';

const BORROW_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 10;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: {
        id: { in: dto.bookIds },
      },
    });

    if (books.length !== dto.bookIds.length) {
      throw new BadRequestException('One or more books do not exist');
    }

    const requestedAt = new Date();
    const dueDate = new Date(requestedAt);
    dueDate.setDate(dueDate.getDate() + BORROW_PERIOD_DAYS);

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            requestedAt,
            dueDate,
          },
        }),
      ),
    );
  }

  async updateStatus(
    id: number,
    dto: UpdateBorrowRequestDto,
  ) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const returnedAt =
      dto.status === BorrowStatus.RETURNED ? new Date() : null;

    const fineAmount = returnedAt
      ? calculateFine(
          request.dueDate,
          returnedAt,
          FINE_RATE_PER_DAY,
        )
      : 0;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        returnedAt,
        fineAmount,
      },
    });
  }
  
  async findAll() {
  return this.prisma.borrowRequest.findMany({
    include: {
      user: true,
      book: true,
    },
    orderBy: {
      requestedAt: 'desc',
    },
  });
}
}
