import { Injectable } from '@nestjs/common';
import { AppDataResult } from './dto/response.dto';

@Injectable()
export class AppService {
  getData(): AppDataResult {
    return {
      items: [],
      total: 3,
    };
  }
}
