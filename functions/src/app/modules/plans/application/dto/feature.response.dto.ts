import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {ResponseBase} from "../../../../../lib/api/response.base";

export class FeatureResponse extends ResponseBase {
  category: string | undefined;
  name: LocalizedString | undefined;
  description: LocalizedString | undefined;
}
