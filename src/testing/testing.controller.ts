import { Body, Controller, Get, Post } from '@nestjs/common';
import { TestingService } from './testing.service';

@Controller('testing')
export class TestingController {
  constructor(private readonly testingService: TestingService) {}
  @Get('data')
  getData() {
    return this.testingService.getData();
  }

  @Get('numbers')
  getNumberData() {
    return this.testingService.getNumberData();
  }

  @Post('sum')
  getSum(@Body() body: {a:number; b: number}){
    return this.testingService.getSum(body.a, body.b);
  }
}
