// src/notes/notes.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { Repository } from 'typeorm';
import { CreateNoteDto } from './dtos/create-note.dto';
import { UpdateNoteDto } from './dtos/update-note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private readonly noteRepo: Repository<Note>,
  ) {}

  async getNotesByUser(userId: string): Promise<Note[]> {
    return this.noteRepo.find({ where: { user: { id: userId } } });
  }

  async createNote(userId: string, dto: CreateNoteDto): Promise<Note> {
    delete dto['id'];
    const note = this.noteRepo.create({
      ...dto,
      user: { id: userId },
    });
    return this.noteRepo.save(note);
  }

  async updateNote(userId: string, id: string, dto: UpdateNoteDto): Promise<Note> {
    const note = await this.noteRepo.findOne({ where: { id, user: { id: userId } } });
    if (!note) throw new NotFoundException('Note not found');
    Object.assign(note, dto);
    return this.noteRepo.save(note);
  }

  async deleteNote(userId: string, id: string): Promise<Note> {
    const note = await this.noteRepo.findOne({ where: { id, user: { id: userId } } });
    if (!note) throw new NotFoundException('Note not found');
    await this.noteRepo.remove(note);
    return note;
  }
}
