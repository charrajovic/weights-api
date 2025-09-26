// src/notes/notes.controller.ts
import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
    UseGuards,
    Request,
    NotFoundException,
  } from '@nestjs/common';
  import { NotesService } from './notes.service';
  import { CreateNoteDto } from './dtos/create-note.dto';
  import { UpdateNoteDto } from './dtos/update-note.dto';
  import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // assume you use JWT auth
  
  @UseGuards(JwtAuthGuard)
  @Controller('notes')
  export class NotesController {
    constructor(private readonly notesService: NotesService) {}
  
    @Get()
    async getNotes(@Request() req) {
      const userId = req.user.id;
      return await this.notesService.getNotesByUser(userId);
    }
  
    @Post()
    async createNote(@Body() createNoteDto: CreateNoteDto, @Request() req) {
      const userId = req.user.id;
      return await this.notesService.createNote(userId, createNoteDto);
    }
  
    @Patch(':id')
    async updateNote(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto, @Request() req) {
      const userId = req.user.id;
      return await this.notesService.updateNote(userId, id, updateNoteDto);
    }
  
    @Delete(':id')
    async deleteNote(@Param('id') id: string, @Request() req) {
      const userId = req.user.id;
      return await this.notesService.deleteNote(userId, id);
    }
  }
  