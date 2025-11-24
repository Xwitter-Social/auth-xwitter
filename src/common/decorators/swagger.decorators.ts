import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SignInDto, AuthResponseDto } from '../../auth/dto';

export const ApiSignIn = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Login de usuário',
      description:
        'Autentica um usuário usando email/username e senha e retorna um token JWT.',
    }),
    ApiBody({
      type: SignInDto,
      description: 'Credenciais utilizadas para autenticação',
    }),
    ApiResponse({
      status: 200,
      description: 'Login realizado com sucesso',
      type: AuthResponseDto,
    }),
    ApiResponse({
      status: 401,
      description: 'Credenciais inválidas',
    }),
  );
