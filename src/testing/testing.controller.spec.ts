import { Test, TestingModule } from '@nestjs/testing';
import { TestingController } from './testing.controller';
import { TestingService } from './testing.service';

describe('TestingController', () => {
  let controller: TestingController;
 let service: TestingService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TestingController],
      providers:[
        {
          provide: TestingService,
          useValue: {
            getData: jest.fn().mockReturnValue('test data'),
            getNumberData: jest.fn().mockReturnValue([1, 2, 3]),
            getSum: jest.fn((a: number, b: number) => a + b),
          },
        },
      ],
    }).compile();

    controller = module.get<TestingController>(TestingController);
  service = module.get<TestingService>(TestingService);
});

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });
    describe('getData', () => {
    it('should return data from the service', () => {
      expect(controller.getData()).toBe('test data');
      expect(service.getData).toHaveBeenCalled();
    });
  });

  describe('getNumberData', () => {
    it('should return number data from the service', () => {
      expect(controller.getNumberData()).toEqual([1, 2, 3]);
      expect(service.getNumberData).toHaveBeenCalled();
    });
  });

  describe('getSum', () => {
    it('should return the sum of two numbers', () => {
      const body = { a: 5, b: 10 };
      expect(controller.getSum(body)).toBe(15);
      expect(service.getSum).toHaveBeenCalledWith(5, 10);
    });
  });
});

// import { Test, TestingModule } from '@nestjs/testing';
// import { TestingController } from './testing.controller';
// import { TestingService } from './testing.service';

// describe('TestingController', () => {
//   let controller: TestingController;

//   beforeEach(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       controllers: [TestingController],
//       providers: [TestingService],
//     }).compile();

//     controller = module.get<TestingController>(TestingController);
//   });

//   it('should be defined', () => {
//     expect(controller).toBeDefined();
//   });
// });
