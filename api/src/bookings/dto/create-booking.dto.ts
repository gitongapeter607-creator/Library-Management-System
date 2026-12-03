
import {
  IsInt,
  IsDateString,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;
}
