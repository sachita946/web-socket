import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

@Injectable()
export class ChatService {
  private message:CreateChatDto[] =[];
  create(createChatDto: CreateChatDto):string {
    console.log('creating chat with data:',createChatDto);
    this.message.push(createChatDto)
    return 'This action adds a new chat';
  }

  findAll():CreateChatDto[]{
    return this.message;
  }

  findOne(id: number) :string{
    return `This action returns a #${id} chat`;
  }

  update( updateChatDto: UpdateChatDto) :string{
    console.log('updating chat with data:',updateChatDto)
    return `This action updates a # chat`;
  }

  remove(id: number) {
    return `This action removes a #${id} chat`;
  }
}
