import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions
} from "class-validator";

export function ArrayOfInstancesOf(
  type: any,
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: "ArrayOfInstancesOf",
      target: object.constructor,
      propertyName: propertyName,
      constraints: [],
      options: validationOptions,
      validator: {
        validate(array: any, args: ValidationArguments) {
          return Array.isArray(array) && array.every((value) => value instanceof type);
        },
      },
    });
  };
}
