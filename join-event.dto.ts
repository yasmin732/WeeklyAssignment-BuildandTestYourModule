import { IsMongoId } from 'class-validator';

export class JoinEventDto {
  // Replace with authenticated user identity in your team's implementation.
  @IsMongoId()
  userId!: string;
}
