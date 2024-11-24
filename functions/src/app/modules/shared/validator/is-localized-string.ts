import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions
} from "class-validator";

export function IsLocalizedString(
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: "IsLocalizedString",
      target: object.constructor,
      propertyName: propertyName,
      constraints: [],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return value &&
            typeof value === "object" &&
            Object.keys(value).length > 0 &&
            Object.keys(value).every(key => typeof value[key] === "string");
        },
      },
    });
  };
}
