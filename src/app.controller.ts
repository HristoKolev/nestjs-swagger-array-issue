import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { AppDataResult } from './dto/response.dto';

@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * Get data with items array and count
   * @returns Returns an object with items array and total count
   */
  @Get()
  getData(): AppDataResult {
    return this.appService.getData();
  }
}
