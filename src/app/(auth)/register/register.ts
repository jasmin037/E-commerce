export interface UserDataType {
  name: string
  email: string
  password: string
  repassword: string
  phone: string
}


export interface RegisterResponse {
  message: string
  user: User
  token: string
}

export interface User {
  name: string
  email: string
  role: string
}
