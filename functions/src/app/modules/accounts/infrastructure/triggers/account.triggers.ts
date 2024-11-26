import {
  InfrastructureEventDispatcher
} from "../../../../../lib/ddd/events/infrastructure-event-broker.contract";
import {onDocumentCreated} from "firebase-functions/v2/firestore";
import {log} from "firebase-functions/logger";
import {
  AccountCreatedInfrastructureEvent
} from "../event/account-created.infrastructure-event";
import {AccountId} from "../../domain/entity/account.entity";

export default function (dispatcher: InfrastructureEventDispatcher) {
  return {
    onAccountCreated: onDocumentCreated("accounts/{accountId}", async (event) => {
      log(`Account created: ${event.params.accountId}`);
      const accountId = event.params.accountId;
      await dispatcher.dispatch(new AccountCreatedInfrastructureEvent({
        accountId: new AccountId(accountId),
      }));
    }),
  }
}
