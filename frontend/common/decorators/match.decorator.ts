import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
} from "class-validator";

// Checks that a field holds the same value as another field of the DTO.
export function Match(property: string, validationOptions?: ValidationOptions) {
  return (target: object, propertyName: string) => {
    registerDecorator({
      name: "match",
      target: target.constructor,
      propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          return value === (args.object as Record<string, unknown>)[property];
        },
      },
    });
  };
}
