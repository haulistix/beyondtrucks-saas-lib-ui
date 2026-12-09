'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var lodashUnified = require('lodash-unified');
var select = require('../../select/src/select2.js');
var runtime = require('../../../utils/vue/props/runtime.js');

const buttonSelectProps = runtime.buildProps({
  ...lodashUnified.pick(select.selectProps, [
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
    type: runtime.definePropType([String, Number, Boolean, Object]),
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
const buttonSelectEmits = lodashUnified.pick(select.selectEmits, [
  "update:modelValue",
  "change",
  "option-select",
  "visible-change",
  "focus",
  "blur",
  "popup-scroll"
]);

exports.buttonSelectEmits = buttonSelectEmits;
exports.buttonSelectProps = buttonSelectProps;
//# sourceMappingURL=button-select.js.map
