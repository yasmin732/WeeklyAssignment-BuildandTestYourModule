import { IsDateString, IsInt, IsMongoId, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @MinLength(3)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsDateString()
  startsAt!: string;

  @IsString()
  @MinLength(2)
  location!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  capacity?: number;

  // Replace with authenticated user identity in your team's implementation.
  @IsMongoId()
  createdBy!: string;
}
