import {
  InfrastructureEventDispatcher
} from "../../../src/lib/ddd/events/infrastructure-event-broker.contract";

export class InfrastructureEventDispatcherMock extends InfrastructureEventDispatcher {
  dispatch = jest.fn();
  setEventReceiver = jest.fn();
}
