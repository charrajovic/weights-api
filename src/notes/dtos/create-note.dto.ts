// src/notes/dto/create-note.dto.ts
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { NoteCategory } from '../types/note-category.enum';

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsNotEmpty()
  date: string;

  @IsString()
  @IsNotEmpty()
  time: string;

  @IsEnum(NoteCategory)
  category: NoteCategory;
}
