import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { SignInDto, AuthResponseDto } from './dto';
import { IUserRepository } from '../user/interfaces/user-repository.interface';
import { IdentifierUtil } from '../common/utils';
import { Messages } from '../common/constants';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(signInDto: SignInDto): Promise<AuthResponseDto> {
    const { identifier, password } = signInDto;
    const whereClause = IdentifierUtil.classifyIdentifier(identifier);

    const user = await this.userRepository.findUnique(whereClause);

    if (!user) {
      throw new UnauthorizedException(Messages.AUTH_INVALID_CREDENTIALS);
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new UnauthorizedException(Messages.AUTH_INVALID_CREDENTIALS);
    }

    const payload = { sub: user.id };

    return {
      accessToken: await this.jwtService.signAsync(payload),
    };
  }
}
