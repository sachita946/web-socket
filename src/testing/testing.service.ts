import { Injectable } from '@nestjs/common';

@Injectable()
export class TestingService {
  data = ['Sample Data 1', 'Sample Data 2', 'Sample Data 3'];
  numberData = [1, 2, 3, 4, 5];

  getData() {
    return this.data;
  }

  getNumberData() {
    return this.numberData;
  }

  getSum(a: number, b: number) {
    return a + b;
  }
}
