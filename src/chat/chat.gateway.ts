import { WebSocketGateway, SubscribeMessage, MessageBody, OnGatewayInit } from '@nestjs/websockets';
import { ChatService } from './chat.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';
import { Server } from 'socket.io';
import { Cron, CronExpression } from '@nestjs/schedule';

@WebSocketGateway({cors:true})
export class ChatGateway implements OnGatewayInit {
  constructor(private readonly chatService: ChatService) {}

  private server :Server;
  afterInit(server: Server) {
    this.server = server;
  }

  @SubscribeMessage('createChat')
  create(@MessageBody() createChatDto: CreateChatDto) {

    //send created chat to all connected clients in 'receiveChat' service
    const createdChat= this.chatService.create(createChatDto);
     this.server.emit('receiveMessage',createChatDto);
     return createdChat;
  }

  @SubscribeMessage('findAllChat')
  async findAll(){
  const message=await this.chatService.findAll();
  this.server.emit('receiveAllMessage',message);
    return message;
  }

  @SubscribeMessage('findOneChat')
  findOne(@MessageBody() id: number) {
    return this.chatService.findOne(id);
  }

  @SubscribeMessage('updateChat')
  update(@MessageBody() updateChatDto: UpdateChatDto) {
    return this.chatService.update(updateChatDto);
  }

  @SubscribeMessage('removeChat')
  remove(@MessageBody() id: number) {
    return this.chatService.remove(id);
  }
  @Cron(CronExpression.EVERY_30_SECONDS)
  sendAllMessage(){
    //sending all message to all connected client every second
    const message=this.chatService.findAll();
    this.server.emit('receiveAllMessage',message)
  }
}
