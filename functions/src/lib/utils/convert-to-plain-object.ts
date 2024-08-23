/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types */

import {Entity} from "../ddd/entity/entity";
import {ValueObject} from "../ddd/vo/value-object.base";

function isEntity(obj: unknown): obj is Entity<unknown> {
  return (
    Object.prototype.hasOwnProperty.call(obj, "toObject") &&
    Object.prototype.hasOwnProperty.call(obj, "id") &&
    ValueObject.isValueObject((obj as Entity<unknown>).id)
  );
}

function convertToPlainObject(item: any): any {
  if (item == null) {
    return item;
  }
  if (ValueObject.isValueObject(item)) {
    return item.toObject();
  }
  if (isEntity(item)) {
    return item.toObject();
  }
  return item;
}

/**
 * Converts Entity/Value Objects props to a plain object.
 * Useful for testing and debugging.
 * @param props
 */
export function convertPropsToObject(props: any): any {
  const propsCopy = structuredClone(props);

  for (const prop in propsCopy) {
    if (Array.isArray(propsCopy[prop])) {
      propsCopy[prop] = (propsCopy[prop] as Array<unknown>).map((item) => {
        return convertToPlainObject(item);
      });
    } else {
      propsCopy[prop] = convertToPlainObject(propsCopy[prop]);
    }
  }

  return propsCopy;
}
