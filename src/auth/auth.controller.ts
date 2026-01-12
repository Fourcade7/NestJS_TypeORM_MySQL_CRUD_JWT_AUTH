import { Controller,  Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';



@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() loginDto:LoginDto) {
    return this.authService.login(loginDto);
  }


  @Post("verify")
  verifyToken(@Body("accessToken") accessToken:string){
    return this.authService.verifyToken(accessToken)
  }

  @Post("refresh")
  refreshToken(@Body("refreshToken") refreshToken:string){
    return this.authService.refreshToken(refreshToken)
  }
  
  
}


/**


@Post()
create(@Body() body: { name: string }) {
  console.log(body.name);
}

@Post()
create(@Body('name') name: string) {
  console.log(name);
}





 */
