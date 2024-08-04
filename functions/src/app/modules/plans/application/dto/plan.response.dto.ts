import {
  BaseResponseProps,
  ResponseBase
} from "../../../../../lib/api/response.base";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";

export class PlanResponseDTO extends ResponseBase {
  constructor(
    props: BaseResponseProps,
    public readonly name: LocalizedString
  ) {
    super(props);
  }
}
