import {Guard} from "../../utils/guard";
import {ArgumentNotProvidedException} from "../../exceptions";
import {convertPropsToObject} from "../../utils/convert-to-plain-object";
import * as _ from "lodash";

/**
 * Domain Primitive is an object that contains only a single value
 */
export type Primitive = string | number | boolean;
export interface DomainPrimitive<T extends Primitive | Date> {
  value: T;
}

type ValueObjectProps<T> = T extends Primitive | Date ? DomainPrimitive<T> : T;

export abstract class ValueObject<PropsT> {

  static isValueObject(obj: unknown): obj is ValueObject<unknown> {
    return obj instanceof ValueObject;
  }

  protected readonly props: ValueObjectProps<PropsT>;

  constructor(props: ValueObjectProps<PropsT>) {
    this.checkIfEmpty(props);
    this.validate(props);
    this.props = props;
  }

  protected abstract validate(props: ValueObjectProps<PropsT>): void;

  /**
   *  Check if two Value Objects are equal. Checks structural equality.
   * @param vo ValueObject
   */
  public equals(vo?: ValueObject<PropsT>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    return _.isEqual(this.toObject(), vo.toObject());
  }

  /**
   * Unpack a value object to get its raw properties
   */
  public toObject(): PropsT {
    if (this.isDomainPrimitive(this.props)) {
      return this.props.value;
    }
    return Object.freeze(convertPropsToObject(this.props));
  }

  private checkIfEmpty(props: ValueObjectProps<PropsT>): void {
    if (
      Guard.isEmpty(props) ||
      (this.isDomainPrimitive(props) && Guard.isEmpty(props.value))
    ) {
      throw new ArgumentNotProvidedException("Property cannot be empty");
    }
  }

  private isDomainPrimitive(
    obj: unknown,
  ): obj is DomainPrimitive<PropsT & (Primitive | Date)> {
    return Object.prototype.hasOwnProperty.call(obj, "value");
  }
}
