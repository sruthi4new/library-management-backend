import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateBookDto {
  @ApiProperty({ description: 'The name of the book' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Author name' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ description: 'ISBN number' })
  @IsString()
  @IsNotEmpty()
  isbn: string;

  @ApiProperty({ description: 'Category ID' })
  @IsMongoId()
  category: string;

  @ApiProperty({ description: 'Librarian ID ' })
  @IsMongoId()
  createdBy: string;

  @ApiProperty({ required: false, description: 'Is the book active?' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ required: false, description: 'Published year' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  publishedYear?: number;
}

export class CreateBookArrayDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBookDto)
  books: CreateBookDto[];
}

export class UpdateBookDto extends PartialType(CreateBookDto) {}