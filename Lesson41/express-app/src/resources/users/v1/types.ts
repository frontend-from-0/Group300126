export interface UserApi {
  id: string;
  username: string;
  email: string;
}

export function toUserApi(user: User): UserApi {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
}

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}
