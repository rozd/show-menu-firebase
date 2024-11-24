import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions
} from "class-validator";

export function IsInstanceOf(
  type: any,
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: "IsInstanceOf",
      target: object.constructor,
      propertyName: propertyName,
      constraints: [],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return value instanceof type;
        },
      },
    });
  };
}
