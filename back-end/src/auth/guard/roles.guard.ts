import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from 'src/constanse/enums';
import { ROLES_KEY } from '../authorization/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Roles[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      throw new Error('User not found in request');
    }

    const userRoles: Roles[] = [];

    // اگر نقش اصلی وجود دارد، اضافه کن
    if (user.role) {
      userRoles.push(user.role);
    }

    // اگر آرایه roles هم وجود دارد، اضافه کن
    if (Array.isArray(user.roles)) {
      userRoles.push(...user.roles);
    }

    // بررسی اینکه آیا حداقل یکی از نقش‌های کاربر در نقش‌های مجاز هست
    return userRoles.some((role: Roles) => requiredRoles.includes(role));
  }
}
