import { Test, TestingModule } from '@nestjs/testing';
import { TestingService } from './testing.service';

describe('TestingService', () => {
  let service: TestingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TestingService],
    }).compile();

    service = module.get<TestingService>(TestingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
 describe('getData',()=>{
  // test case for getData method
  it('getData() method should return the array of data',()=>{
    expect(service.getData()).toEqual([
      'Sample Data 1',
      'Sample Data 2',
      'Sample Data 3',

    ])
  });
  });

  //test case for get number-data
  describe('getNumberData',()=>{
  it('getNumber() method should return the array of the number',()=>{
    expect(service.getNumberData()).toEqual([1,2,3,4,5])
  });
})

  //test case for
  describe('getSum',()=>{
  it ('should return sum of provided values',()=>{
    expect(service.getSum(2,3)).toBe(5);
  });

  it('should return sum as 0 when -2,2 are provided',()=>{
    expect(service.getSum(-2,2)).toBe(0);
  });
})
  });
