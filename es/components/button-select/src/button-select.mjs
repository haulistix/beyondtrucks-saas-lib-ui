import { pick } from 'lodash-unified';
import { selectProps, selectEmits } from '../../select/src/select2.mjs';
import { buildProps, definePropType } from '../../../utils/vue/props/runtime.mjs';

const buttonSelectProps = buildProps({
  ...pick(selectProps, [
    "options",
    "props",
    "valueKey",
    "placeholder",
    "disabled",
    "loading",
    "loadingText",
    "noDataText",
    "noMatchText",
    "showOptionTooltip",
    "beforeChange",
    "name",
    "id",
    "tabindex",
    "validateEvent",
    "emptyValues",
    "valueOnClear",
    "placement",
    "fallbackPlacements",
    "offset",
    "teleported",
    "appendTo",
    "popperClass",
    "popperStyle",
    "popperOptions",
    "persistent",
    "optionWidth"
  ]),
  modelValue: {
    type: definePropType([String, Number, Boolean, Object]),
    default: void 0
  },
  prefix: {
    type: String,
    default: ""
  },
  fitInputWidth: {
    type: Boolean,
    default: false
  }
});
const buttonSelectEmits = pick(selectEmits, [
  "update:modelValue",
  "change",
  "option-select",
  "visible-change",
  "focus",
  "blur",
  "popup-scroll"
]);

export { buttonSelectEmits, buttonSelectProps };
//# sourceMappingURL=button-select.mjs.map
