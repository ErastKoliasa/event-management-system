import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ForwardGeocodeQueryDto {
  @ApiProperty({ example: 'Kyiv' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(120)
  city!: string;

  @ApiProperty({ example: 'Ukraine' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(120)
  country!: string;
}
