import { Controller, Get, Req } from '@nestjs/common';
import { log } from 'console';

@Controller('user')
export class UserController {
    @Get()
    getUser(@Req() request: Request) {
        log('Received request:', request);
        return 'This is the user controller';
    }
}
