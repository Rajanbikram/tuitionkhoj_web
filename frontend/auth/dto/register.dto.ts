import "reflect-metadata";
import { Transform } from "class-transformer";
import {
  Equals,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsStrongPassword,
  Matches,
} from "class-validator";
import { Match } from "@/common/decorators/match.decorator";

// name, email, phoneNumber and password use the same names as the backend's
// CreateUserDto. As in LoginDto, the most basic rule goes last.
export class RegisterDto {
  @IsIn(["student", "tutor"], { message: "Please choose Student or Tutor" })
  role: "student" | "tutor";

  @Transform(({ value }) => value?.trim())
  @IsNotEmpty({ message: "Full name is required" })
  name: string;

  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email: string;

  @IsIn(["+977"], { message: "Please choose a country code" })
  countryCode: string;

  @Matches(/^9[78]\d{8}$/, {
    message: "Enter a 10-digit mobile number starting with 97 or 98",
  })
  @IsNotEmpty({ message: "Phone number is required" })
  phoneNumber: string;

  // The default rules of IsStrongPassword, the same as the backend.
  @IsStrongPassword(
    {},
    {
      message:
        "Use at least 8 characters with an uppercase letter, a lowercase letter, a number and a symbol",
    },
  )
  @IsNotEmpty({ message: "Password is required" })
  password: string;

  @Match("password", { message: "Passwords do not match" })
  @IsNotEmpty({ message: "Please confirm your password" })
  confirmPassword: string;

  @Equals(true, { message: "You must agree to the Terms & Privacy Policy" })
  agreeToTerms: boolean;
}
