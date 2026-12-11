import { SetMetadata } from '@nestjs/common';
import { Roles } from 'src/constanse/enums';

export const ROLES_KEY = 'roles';
export const DRoles = (...roles: Roles[]) => SetMetadata(ROLES_KEY, roles);
