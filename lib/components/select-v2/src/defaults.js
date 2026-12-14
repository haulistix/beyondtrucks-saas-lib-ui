'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var core = require('@popperjs/core');
var iconsVue = require('@element-plus/icons-vue');
var useProps = require('./useProps.js');
var runtime = require('../../../utils/vue/props/runtime.js');
var icon = require('../../../utils/vue/icon.js');
var content = require('../../tooltip/src/content2.js');
var index = require('../../../hooks/use-size/index.js');
var tag = require('../../tag/src/tag2.js');
var types = require('../../../utils/types.js');
var index$1 = require('../../../hooks/use-empty-values/index.js');
var index$2 = require('../../../hooks/use-aria/index.js');
var event = require('../../../constants/event.js');

const SELECT_V2_GROUP_DIVIDER_SIZE = 17;
const SELECT_V2_GROUP_TITLE_HEIGHT = 24;
const SELECT_V2_DEFAULT_ITEM_HEIGHT = 40;
const selectV2Props = runtime.buildProps({
  allowCreate: Boolean,
  autocomplete: {
    type: runtime.definePropType(String),
    default: "none"
  },
  floatLabel: {
    type: Boolean,
    default: true
  },
  haveAll: {
    type: String
  },
  automaticDropdown: Boolean,
  inputType: {
    type: String,
    values: ["error", "info", "warning"]
  },
  clearable: Boolean,
  clearIcon: {
    type: icon.iconPropType,
    default: iconsVue.CircleClose
  },
  effect: {
    type: runtime.definePropType(String),
    default: "light"
  },
  collapseTags: Boolean,
  collapseTagsTooltip: Boolean,
  maxCollapseTags: {
    type: Number,
    default: 1
  },
  defaultFirstOption: Boolean,
  disabled: Boolean,
  showValidatedTooltip: Boolean,
  estimatedOptionHeight: {
    type: Number,
    default: void 0
  },
  filterable: {
    type: Boolean,
    default: true
  },
  showOptionTooltip: {
    type: Boolean,
    default: true
  },
  beforeChange: {
    type: runtime.definePropType(Function)
  },
  filterMethod: {
    type: runtime.definePropType(Function)
  },
  height: {
    type: Number,
    default: 274
  },
  itemHeight: {
    type: Number,
    default: SELECT_V2_DEFAULT_ITEM_HEIGHT
  },
  id: String,
  loading: Boolean,
  loadingText: String,
  modelValue: {
    type: runtime.definePropType([Array, String, Number, Boolean, Object]),
    default: void 0
  },
  multiple: Boolean,
  multipleLimit: {
    type: Number,
    default: 0
  },
  selectAllExcludedValues: {
    type: runtime.definePropType(Array),
    default: () => []
  },
  showSelectAll: {
    type: Boolean,
    default: true
  },
  name: String,
  noDataText: String,
  noMatchText: String,
  remoteMethod: {
    type: runtime.definePropType(Function)
  },
  reserveKeyword: {
    type: Boolean,
    default: true
  },
  options: {
    type: runtime.definePropType(Array),
    required: true
  },
  placeholder: {
    type: String
  },
  teleported: content.useTooltipContentProps.teleported,
  persistent: {
    type: Boolean,
    default: true
  },
  popperClass: content.useTooltipContentProps.popperClass,
  popperStyle: content.useTooltipContentProps.popperStyle,
  popperOptions: {
    type: runtime.definePropType(Object),
    default: () => ({})
  },
  remote: Boolean,
  debounce: {
    type: Number,
    default: 300
  },
  size: index.useSizeProp,
  expand: Boolean,
  props: {
    type: runtime.definePropType(Object),
    default: () => useProps.defaultProps
  },
  valueKey: {
    type: String,
    default: "value"
  },
  scrollbarAlwaysOn: Boolean,
  validateEvent: {
    type: Boolean,
    default: true
  },
  offset: {
    type: Number,
    default: 4
  },
  showArrow: Boolean,
  placement: {
    type: runtime.definePropType(String),
    values: core.placements,
    default: "bottom-start"
  },
  fallbackPlacements: {
    type: runtime.definePropType(Array),
    default: ["bottom-start", "top-start", "right", "left"]
  },
  tagType: { ...tag.tagProps.type, default: "info" },
  tagEffect: { ...tag.tagProps.effect, default: "light" },
  tabindex: {
    type: [String, Number],
    default: 0
  },
  appendTo: content.useTooltipContentProps.appendTo,
  fitInputWidth: {
    type: [Boolean, Number],
    default: true,
    validator(val) {
      return types.isBoolean(val) || types.isNumber(val);
    }
  },
  suffixIcon: {
    type: icon.iconPropType,
    default: iconsVue.ArrowDown
  },
  ...index$1.useEmptyValuesProps,
  ...index$2.useAriaProps(["ariaLabel"])
});
const optionV2Props = runtime.buildProps({
  data: Array,
  disabled: Boolean,
  hovering: Boolean,
  item: {
    type: runtime.definePropType(Object),
    required: true
  },
  index: Number,
  style: Object,
  selected: Boolean,
  created: Boolean,
  showSelectionSection: Boolean
});
const selectV2Emits = {
  "validated-tooltip-click": (item) => true,
  [event.UPDATE_MODEL_EVENT]: (val) => true,
  [event.CHANGE_EVENT]: (val) => true,
  "option-select": (option, val) => true,
  "select-all": (val) => true,
  "remove-tag": (val) => true,
  "visible-change": (visible) => true,
  focus: (evt) => evt instanceof FocusEvent,
  blur: (evt) => evt instanceof FocusEvent,
  clear: () => true
};
const optionV2Emits = {
  hover: (index) => types.isNumber(index),
  select: (val, index) => true
};

exports.SELECT_V2_DEFAULT_ITEM_HEIGHT = SELECT_V2_DEFAULT_ITEM_HEIGHT;
exports.SELECT_V2_GROUP_DIVIDER_SIZE = SELECT_V2_GROUP_DIVIDER_SIZE;
exports.SELECT_V2_GROUP_TITLE_HEIGHT = SELECT_V2_GROUP_TITLE_HEIGHT;
exports.optionV2Emits = optionV2Emits;
exports.optionV2Props = optionV2Props;
exports.selectV2Emits = selectV2Emits;
exports.selectV2Props = selectV2Props;
//# sourceMappingURL=defaults.js.map
