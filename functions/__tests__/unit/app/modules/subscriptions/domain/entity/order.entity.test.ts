import {
  CreateOrderProps
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.props";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";
import {
  ShipmentInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipment-info.vo";
import {
  ShippingMethod
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipping-method.enum";
import {
  CustomerInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/customer-info.vo";
import {
  OrderProduct
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-product.vo";
import {EntityId} from "../../../../../../../src/lib/ddd/entity/entity";
import {
  Price
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/price.vo";
import {
  Order
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.entity";
import {
  OrderStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-status.enum";
import {
  Currency
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/currency.vo";

describe("Order", async () => {

  it("should fill all required field on create", () => {

    const props: CreateOrderProps = {
      accountId: new AccountId("acc:123"),
      customerId: new UserId("usr:456"),
      shipment: new ShipmentInfo({
        method: ShippingMethod.electronic,
        address: "test shipping address",
      }),
      customer: new CustomerInfo({
        name: "John",
        address: "test address",
        email: "some@email.com",
        phone: "+1043123123"
      }),
      lineItems: [
        new OrderProduct({
          productId: new EntityId("prd:789"),
          sku: "789",
          productName: {
            en: "Test Product",
          },
          quantity: 1,
          productPrice: new Price({
            amount: 100,
            currency: new Currency({
              name: "USD",
              base: null,
              digits: null,
              symbol: null
            })
          })
        })
      ],
      discounts: [],
      userData: {
        someKey: "someValue"
      }
    }

    const order = Order.create(props);

    expect(order.accountId.value).toBe("acc:123")
    expect(order.customerId.value).toBe("usr:456")
    expect(order.shipment.address).toBe("test shipping address")
    expect(order.customer.name).toBe("John")
    expect(order.products[0].productName.en).toBe("Test Product")
    expect(order.products[0].quantity).toBe(1)
    expect(order.products[0].productPrice.amount).toBe(100)
    expect(order.products[0].productPrice.currency).toBe("USD")
    expect(order.userData.someKey).toBe("someValue")
    expect(order.status).toBe(OrderStatus.created)
    expect(order.transactions).toEqual([])

  })

})
