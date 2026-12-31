import "reflect-metadata";
import { IsBoolean, IsEmail, IsNotEmpty } from "class-validator";

// The form shows one message per field. Decorators run from the bottom up,
// so the most basic rule goes last.
export class LoginDto {
  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email: string;

  @IsNotEmpty({ message: "Password is required" })
  password: string;

  @IsBoolean()
  rememberMe: boolean;
}
