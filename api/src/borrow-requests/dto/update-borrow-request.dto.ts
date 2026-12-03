import { IsEnum } from 'class-validator';
import { BorrowStatus } from '../borrow-status.js';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;
}