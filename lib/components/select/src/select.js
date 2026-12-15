'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var vue = require('vue');
var index$2 = require('../../tooltip/index.js');
var floatLabel = require('../../tooltip/src/float-label.js');
var index$1 = require('../../scrollbar/index.js');
var index = require('../../tag/index.js');
var index$3 = require('../../icon/index.js');
var index$4 = require('../../checkbox/index.js');
var useProps = require('../../select-v2/src/useProps.js');
var option = require('./option2.js');
var selectDropdown = require('./select-dropdown.js');
var useSelect = require('./useSelect.js');
var useFloatingSelection = require('./useFloatingSelection.js');
var useSelectionTooltip = require('./useSelectionTooltip.js');
var token = require('./token.js');
var options = require('./options.js');
var select = require('./select2.js');
var optionGroup = require('./option-group.js');
var pluginVue_exportHelper = require('../../../_virtual/plugin-vue_export-helper.js');
var index$5 = require('../../../directives/click-outside/index.js');
var index$6 = require('../../../hooks/use-calc-input-width/index.js');
var event = require('../../../constants/event.js');
var shared = require('@vue/shared');
var types = require('../../../utils/types.js');
var vnode = require('../../../utils/vue/vnode.js');

const COMPONENT_NAME = "ElSelect";
const _sfc_main = vue.defineComponent({
  name: COMPONENT_NAME,
  componentName: COMPONENT_NAME,
  components: {
    ElFloatLabel: floatLabel["default"],
    ElSelectMenu: selectDropdown["default"],
    ElOption: option["default"],
    ElOptions: options["default"],
    ElOptionGroup: optionGroup["default"],
    ElTag: index.ElTag,
    ElScrollbar: index$1.ElScrollbar,
    ElTooltip: index$2.ElTooltip,
    ElIcon: index$3.ElIcon,
    ElCheckbox: index$4.ElCheckbox
  },
  directives: { ClickOutside: index$5["default"] },
  props: select.selectProps,
  emits: [
    event.UPDATE_MODEL_EVENT,
    event.CHANGE_EVENT,
    "option-select",
    "select-all",
    "remove-tag",
    "add-item",
    "clear",
    "visible-change",
    "focus",
    "blur",
    "popup-scroll",
    "validated-tooltip-click"
  ],
  setup(props, { emit, slots }) {
    const instance = vue.getCurrentInstance();
    const originalWarnHandler = instance.appContext.config.warnHandler;
    instance.appContext.config.warnHandler = (...args) => {
      if (!args[0] || args[0].includes('Slot "default" invoked outside of the render function')) {
        return;
      }
      console.warn(...args);
    };
    const modelValue = vue.computed(() => {
      const { modelValue: rawModelValue, multiple } = props;
      const fallback = multiple ? [] : void 0;
      if (shared.isArray(rawModelValue)) {
        return multiple ? rawModelValue : fallback;
      }
      return multiple ? fallback : rawModelValue;
    });
    const _props = vue.reactive({
      ...vue.toRefs(props),
      modelValue
    });
    const API = useSelect.useSelect(_props, emit);
    const { floating, floatingMinHeight } = useFloatingSelection.useFloatingSelection(props, API);
    const floatLabelRef = vue.ref();
    const validateError = vue.computed(() => API.validateState.value === "error");
    const isValidatedTooltip = vue.computed(() => props.showValidatedTooltip && !validateError.value);
    const {
      tooltip: selectionTooltip,
      handleMouseMove: handleSelectionMouseMove,
      handleMouseLeave: handleSelectionMouseLeave,
      hide: hideSelectionTooltip
    } = useSelectionTooltip.useSelectionTooltip(API.selectionRef, API.collapseItemRef, vue.computed(() => props.multiple), API.hasModelValue, isValidatedTooltip);
    const handleValidatedTooltipClick = () => {
      const selected = API.states.selected[selectionTooltip.index];
      if (selected)
        emit("validated-tooltip-click", API.getLabelSlotItem(selected));
    };
    const { calculatorRef, inputStyle } = index$6.useCalcInputWidth();
    const { getLabel, getValue, getOptions, getDisabled, getTip } = useProps.useProps(props);
    const validateMsg = vue.computed(() => {
      var _a;
      return String((_a = API == null ? void 0 : API.validateMessage.value) != null ? _a : "");
    });
    const showEmptyErrorTooltip = vue.computed(() => props.inputType === "error" && !API.hasModelValue.value);
    const errorTooltipContent = vue.computed(() => {
      if (validateError.value && validateMsg.value)
        return validateMsg.value;
      if (showEmptyErrorTooltip.value)
        return "Required";
      return "";
    });
    const errorTooltipDisabled = vue.computed(() => !errorTooltipContent.value);
    const errorTooltipVisible = vue.ref(false);
    const dropdownPlacement = vue.ref(props.placement);
    const dropdownPlacementModifier = {
      name: "syncErrorTooltipPlacement",
      enabled: true,
      phase: "afterWrite",
      fn: ({ state }) => {
        dropdownPlacement.value = state.placement;
      }
    };
    const dropdownPopperOptions = vue.computed(() => {
      var _a;
      return {
        ...props.popperOptions,
        modifiers: [
          ...(_a = props.popperOptions.modifiers) != null ? _a : [],
          dropdownPlacementModifier
        ]
      };
    });
    const errorTooltipPlacement = vue.computed(() => API.dropdownMenuVisible.value && dropdownPlacement.value.startsWith("top") ? "left-start" : "top-start");
    const handleSelectClick = () => {
      API.toggleMenu();
      errorTooltipVisible.value = !errorTooltipDisabled.value;
    };
    const handleSelectClickOutside = (event) => {
      errorTooltipVisible.value = false;
      API.handleClickOutside(event);
    };
    vue.watch([API.isFocused, errorTooltipDisabled], ([focused, disabled]) => {
      errorTooltipVisible.value = focused && !disabled;
    });
    const getOptionProps = (option) => ({
      label: getLabel(option),
      value: getValue(option),
      disabled: getDisabled(option),
      tip: getTip(option),
      rawOption: option
    });
    const flatTreeSelectData = (data) => {
      return data.reduce((acc, item) => {
        acc.push(item);
        if (item.children && item.children.length > 0) {
          acc.push(...flatTreeSelectData(item.children));
        }
        return acc;
      }, []);
    };
    const handleAddSelect = () => {
      emit("add-item", API.states.inputValue);
    };
    const manuallyRenderSlots = (vnodes) => {
      const children = vnode.flattedChildren(vnodes || []);
      children.forEach((item) => {
        var _a;
        if (shared.isObject(item) && (item.type.name === "ElOption" || item.type.name === "ElTree")) {
          const _name = item.type.name;
          if (_name === "ElTree") {
            const treeData = ((_a = item.props) == null ? void 0 : _a.data) || [];
            const flatData = flatTreeSelectData(treeData);
            flatData.forEach((treeItem) => {
              treeItem.rawOption = treeItem;
              treeItem.currentLabel = treeItem.label || (shared.isObject(treeItem.value) ? "" : treeItem.value);
              API.onOptionCreate(treeItem);
            });
          } else if (_name === "ElOption") {
            const obj = { ...item.props };
            obj.currentLabel = obj.label || (shared.isObject(obj.value) ? "" : obj.value);
            API.onOptionCreate(obj);
          }
        }
      });
    };
    vue.watch(() => {
      var _a;
      return [(_a = slots.default) == null ? void 0 : _a.call(slots), modelValue.value];
    }, () => {
      var _a;
      if (props.persistent || API.states.options.size > 0) {
        return;
      }
      manuallyRenderSlots((_a = slots.default) == null ? void 0 : _a.call(slots));
    }, {
      immediate: true
    });
    vue.provide(token.selectKey, vue.reactive({
      props: _props,
      states: API.states,
      selectRef: API.selectRef,
      optionsArray: API.optionsArray,
      setSelected: API.setSelected,
      handleOptionSelect: API.handleOptionSelect,
      onOptionCreate: API.onOptionCreate,
      onOptionDestroy: API.onOptionDestroy
    }));
    const selectedLabel = vue.computed(() => {
      if (!props.multiple) {
        return API.states.selectedLabel;
      }
      return API.states.selected.map((i) => i.currentLabel);
    });
    vue.onBeforeUnmount(() => {
      instance.appContext.config.warnHandler = originalWarnHandler;
    });
    return {
      ...API,
      floating,
      floatingMinHeight,
      selectionTooltip,
      isValidatedTooltip,
      handleSelectionMouseLeave,
      handleValidatedTooltipClick,
      floatLabelRef,
      handleSelectionMouseMove,
      hideSelectionTooltip,
      modelValue,
      selectedLabel,
      calculatorRef,
      inputStyle,
      validateError,
      validateMsg,
      errorTooltipContent,
      errorTooltipDisabled,
      errorTooltipVisible,
      errorTooltipPlacement,
      dropdownPopperOptions,
      handleSelectClick,
      handleSelectClickOutside,
      handleAddSelect,
      getLabel,
      isEmpty: types.isEmpty,
      getValue,
      getOptions,
      getDisabled,
      getOptionProps
    };
  }
});
function _sfc_render(_ctx, _cache) {
  const _component_el_float_label = vue.resolveComponent("el-float-label");
  const _component_el_tag = vue.resolveComponent("el-tag");
  const _component_el_tooltip = vue.resolveComponent("el-tooltip");
  const _component_el_icon = vue.resolveComponent("el-icon");
  const _component_el_option = vue.resolveComponent("el-option");
  const _component_el_option_group = vue.resolveComponent("el-option-group");
  const _component_el_options = vue.resolveComponent("el-options");
  const _component_el_scrollbar = vue.resolveComponent("el-scrollbar");
  const _component_el_checkbox = vue.resolveComponent("el-checkbox");
  const _component_el_select_menu = vue.resolveComponent("el-select-menu");
  const _directive_click_outside = vue.resolveDirective("click-outside");
  return vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", {
    ref: "selectRef",
    class: vue.normalizeClass([
      _ctx.nsSelect.b(),
      _ctx.nsSelect.m(_ctx.selectSize),
      _ctx.nsSelect.m(_ctx.inputType),
      _ctx.nsSelect.is("expanded", _ctx.$props.expand),
      _ctx.nsSelect.is("floating", _ctx.floating),
      {
        [_ctx.nsSelect.m("inputType")]: !!_ctx.inputType,
        [_ctx.nsSelect.m("filled")]: !!_ctx.inputType && _ctx.hasModelValue,
        "multi-select": _ctx.multiple && _ctx.isFocused
      }
    ]),
    style: vue.normalizeStyle({ minHeight: _ctx.floatingMinHeight }),
    [vue.toHandlerKey(_ctx.mouseEnterEventName)]: ($event) => _ctx.states.inputHovering = true,
    onMouseleave: ($event) => _ctx.states.inputHovering = false
  }, [
    vue.createVNode(_component_el_tooltip, {
      trigger: "click",
      effect: "light",
      placement: _ctx.errorTooltipPlacement,
      offset: 4,
      content: _ctx.errorTooltipContent,
      disabled: _ctx.errorTooltipDisabled,
      visible: _ctx.errorTooltipVisible,
      "show-after": 0,
      "hide-after": 0,
      transition: "none"
    }, {
      default: vue.withCtx(() => [
        vue.createElementVNode("div", {
          class: vue.normalizeClass([
            _ctx.nsSelect.e("container"),
            _ctx.nsSelect.is("append", !!_ctx.$slots.append),
            _ctx.nsSelect.is("multiple", _ctx.multiple)
          ])
        }, [
          vue.createVNode(_component_el_tooltip, {
            ref: "tooltipRef",
            visible: _ctx.dropdownMenuVisible,
            placement: _ctx.placement,
            teleported: _ctx.teleported,
            "popper-class": [_ctx.nsSelect.e("popper"), _ctx.popperClass],
            "popper-style": _ctx.popperStyle,
            "popper-options": _ctx.dropdownPopperOptions,
            "fallback-placements": _ctx.fallbackPlacements,
            effect: _ctx.effect,
            pure: "",
            trigger: "click",
            transition: `${_ctx.nsSelect.namespace.value}-zoom-in-top`,
            "stop-popper-mouse-event": false,
            "gpu-acceleration": false,
            persistent: _ctx.persistent,
            "append-to": _ctx.appendTo,
            "show-arrow": false,
            offset: _ctx.offset,
            onBeforeShow: _ctx.handleMenuEnter,
            onHide: ($event) => _ctx.states.isBeforeHide = false
          }, {
            default: vue.withCtx(() => {
              var _a;
              return [
                vue.createElementVNode("div", {
                  ref: "wrapperRef",
                  class: vue.normalizeClass([
                    _ctx.nsSelect.e("wrapper"),
                    _ctx.nsSelect.is("focused", _ctx.isFocused),
                    _ctx.nsSelect.is("all", !!_ctx.haveAll),
                    _ctx.nsSelect.is("hovering", _ctx.states.inputHovering),
                    _ctx.nsSelect.is("filterable", _ctx.filterable),
                    _ctx.nsSelect.is("disabled", _ctx.selectDisabled),
                    _ctx.nsSelect.is("value", _ctx.hasModelValue),
                    _ctx.nsSelect.is("multiple", _ctx.multiple)
                  ]),
                  onClick: vue.withModifiers(_ctx.handleSelectClick, ["prevent"]),
                  onMousemove: _ctx.handleSelectionMouseMove,
                  onMouseleave: _ctx.handleSelectionMouseLeave
                }, [
                  _ctx.floatLabel ? (vue.openBlock(), vue.createBlock(_component_el_float_label, {
                    key: 0,
                    ref: "floatLabelRef",
                    immediate: "",
                    class: vue.normalizeClass(["float-label", {
                      "prefix-label": _ctx.$slots.prefix,
                      "select-visible": _ctx.dropdownMenuVisible || !_ctx.isEmpty(_ctx.states.inputValue)
                    }]),
                    text: _ctx.placeholder,
                    onBeforeShow: _ctx.hideSelectionTooltip
                  }, vue.createSlots({
                    _: 2
                  }, [
                    _ctx.$slots.labelIcon ? {
                      name: "labelIcon",
                      fn: vue.withCtx(() => [
                        vue.renderSlot(_ctx.$slots, "labelIcon")
                      ])
                    } : void 0
                  ]), 1032, ["text", "class", "onBeforeShow"])) : vue.createCommentVNode("v-if", true),
                  _ctx.$slots.prefix ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 1,
                    ref: "prefixRef",
                    class: vue.normalizeClass(_ctx.nsSelect.e("prefix"))
                  }, [
                    vue.renderSlot(_ctx.$slots, "prefix")
                  ], 2)) : vue.createCommentVNode("v-if", true),
                  vue.createElementVNode("div", {
                    ref: "selectionRef",
                    class: vue.normalizeClass([
                      _ctx.nsSelect.e("selection"),
                      _ctx.nsSelect.is("near", _ctx.multiple && !_ctx.$slots.prefix && !!_ctx.states.selected.length)
                    ])
                  }, [
                    _ctx.multiple ? vue.renderSlot(_ctx.$slots, "tag", {
                      key: 0,
                      data: _ctx.states.selected,
                      deleteTag: _ctx.deleteTag,
                      selectDisabled: _ctx.selectDisabled
                    }, () => [
                      _ctx.haveAll && !_ctx.states.selected.length ? (vue.openBlock(), vue.createElementBlock("span", {
                        key: 0,
                        class: "select-all-tag"
                      }, vue.toDisplayString(_ctx.haveAll), 1)) : vue.createCommentVNode("v-if", true),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.showTagList, (item) => {
                        return vue.openBlock(), vue.createElementBlock("div", {
                          key: _ctx.getValueKey(item),
                          class: vue.normalizeClass(_ctx.nsSelect.e("selected-item"))
                        }, [
                          vue.createVNode(_component_el_tag, {
                            closable: false,
                            size: _ctx.collapseTagSize,
                            type: _ctx.tagType,
                            effect: _ctx.tagEffect,
                            "disable-transitions": "",
                            style: vue.normalizeStyle(_ctx.tagStyle),
                            round: ""
                          }, {
                            default: vue.withCtx(() => [
                              vue.createElementVNode("span", {
                                class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                              }, [
                                vue.renderSlot(_ctx.$slots, "label", {
                                  item: _ctx.getLabelSlotItem(item),
                                  index: item.index,
                                  label: item.currentLabel,
                                  value: item.value
                                }, () => [
                                  vue.createTextVNode(vue.toDisplayString(item.currentLabel), 1)
                                ])
                              ], 2)
                            ]),
                            _: 2
                          }, 1032, ["size", "type", "effect", "style"])
                        ], 2);
                      }), 128)),
                      _ctx.collapseTags && _ctx.states.selected.length > _ctx.maxCollapseTags ? (vue.openBlock(), vue.createBlock(_component_el_tooltip, {
                        key: 1,
                        ref: "tagTooltipRef",
                        "show-after": 0,
                        "hide-after": 0,
                        transition: "none",
                        disabled: _ctx.dropdownMenuVisible || !_ctx.collapseTagsTooltip,
                        "fallback-placements": ["bottom", "top", "right", "left"],
                        effect: _ctx.effect,
                        placement: "bottom",
                        "popper-class": _ctx.popperClass,
                        "popper-style": _ctx.popperStyle,
                        teleported: _ctx.teleported
                      }, {
                        default: vue.withCtx(() => [
                          vue.createElementVNode("div", {
                            ref: "collapseItemRef",
                            class: vue.normalizeClass(_ctx.nsSelect.e("selected-item"))
                          }, [
                            vue.createVNode(_component_el_tag, {
                              closable: false,
                              size: _ctx.collapseTagSize,
                              type: _ctx.tagType,
                              effect: _ctx.tagEffect,
                              "disable-transitions": "",
                              style: vue.normalizeStyle(_ctx.collapseTagStyle),
                              round: ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createElementVNode("span", {
                                  class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                                }, " + " + vue.toDisplayString(_ctx.states.selected.length - _ctx.maxCollapseTags), 3)
                              ]),
                              _: 1
                            }, 8, ["size", "type", "effect", "style"])
                          ], 2)
                        ]),
                        content: vue.withCtx(() => [
                          vue.createElementVNode("div", {
                            ref: "tagMenuRef",
                            class: vue.normalizeClass(_ctx.nsSelect.e("selection"))
                          }, [
                            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.collapseTagList, (item) => {
                              return vue.openBlock(), vue.createElementBlock("div", {
                                key: _ctx.getValueKey(item),
                                class: vue.normalizeClass(_ctx.nsSelect.e("selected-item"))
                              }, [
                                vue.createVNode(_component_el_tag, {
                                  class: "in-tooltip",
                                  closable: false,
                                  size: _ctx.collapseTagSize,
                                  type: _ctx.tagType,
                                  effect: _ctx.tagEffect,
                                  "disable-transitions": "",
                                  round: ""
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createElementVNode("span", {
                                      class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                                    }, [
                                      vue.renderSlot(_ctx.$slots, "label", {
                                        item: _ctx.getLabelSlotItem(item),
                                        index: item.index,
                                        label: item.currentLabel,
                                        value: item.value
                                      }, () => [
                                        vue.createTextVNode(vue.toDisplayString(item.currentLabel), 1)
                                      ])
                                    ], 2)
                                  ]),
                                  _: 2
                                }, 1032, ["size", "type", "effect"])
                              ], 2);
                            }), 128))
                          ], 2)
                        ]),
                        _: 3
                      }, 8, ["disabled", "effect", "popper-class", "popper-style", "teleported"])) : vue.createCommentVNode("v-if", true)
                    ]) : vue.createCommentVNode("v-if", true),
                    vue.createElementVNode("div", {
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("input-wrapper"),
                        _ctx.nsSelect.is("hidden", !_ctx.filterable)
                      ])
                    }, [
                      vue.withDirectives(vue.createElementVNode("input", {
                        id: _ctx.inputId,
                        ref: "inputRef",
                        "onUpdate:modelValue": ($event) => _ctx.states.inputValue = $event,
                        type: "text",
                        name: _ctx.name,
                        class: vue.normalizeClass([_ctx.nsSelect.e("input"), _ctx.nsSelect.is(_ctx.selectSize)]),
                        disabled: _ctx.selectDisabled,
                        autocomplete: _ctx.autocomplete,
                        maxlength: _ctx.filterMaxLength,
                        style: vue.normalizeStyle(_ctx.inputStyle),
                        tabindex: _ctx.tabindex,
                        role: "combobox",
                        readonly: !_ctx.filterable,
                        spellcheck: "false",
                        "aria-activedescendant": ((_a = _ctx.hoverOption) == null ? void 0 : _a.id) || "",
                        "aria-controls": _ctx.contentId,
                        "aria-expanded": _ctx.dropdownMenuVisible,
                        "aria-label": _ctx.ariaLabel,
                        "aria-autocomplete": "none",
                        "aria-haspopup": "listbox",
                        onKeydown: [
                          vue.withKeys(vue.withModifiers(($event) => _ctx.navigateOptions("next"), ["stop", "prevent"]), ["down"]),
                          vue.withKeys(vue.withModifiers(($event) => _ctx.navigateOptions("prev"), ["stop", "prevent"]), ["up"]),
                          vue.withKeys(vue.withModifiers(_ctx.handleEsc, ["stop", "prevent"]), ["esc"]),
                          vue.withKeys(vue.withModifiers(_ctx.selectOption, ["stop", "prevent"]), ["enter"]),
                          vue.withKeys(vue.withModifiers(_ctx.deletePrevTag, ["stop"]), ["delete"])
                        ],
                        onCompositionstart: _ctx.handleCompositionStart,
                        onCompositionupdate: _ctx.handleCompositionUpdate,
                        onCompositionend: _ctx.handleCompositionEnd,
                        onInput: _ctx.onInput,
                        onClick: vue.withModifiers(_ctx.toggleMenu, ["stop"])
                      }, null, 46, ["id", "onUpdate:modelValue", "name", "disabled", "autocomplete", "maxlength", "tabindex", "readonly", "aria-activedescendant", "aria-controls", "aria-expanded", "aria-label", "onKeydown", "onCompositionstart", "onCompositionupdate", "onCompositionend", "onInput", "onClick"]), [
                        [vue.vModelText, _ctx.states.inputValue]
                      ]),
                      _ctx.filterable ? (vue.openBlock(), vue.createElementBlock("span", {
                        key: 0,
                        ref: "calculatorRef",
                        "aria-hidden": "true",
                        class: vue.normalizeClass(_ctx.nsSelect.e("input-calculator")),
                        textContent: vue.toDisplayString(_ctx.states.inputValue)
                      }, null, 10, ["textContent"])) : vue.createCommentVNode("v-if", true)
                    ], 2),
                    !_ctx.floatLabel && !_ctx.states.inputValue || _ctx.shouldShowPlaceholder && _ctx.hasModelValue ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 1,
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("placeholder"),
                        _ctx.nsSelect.is("transparent", !_ctx.hasModelValue || _ctx.expanded && !_ctx.states.inputValue)
                      ])
                    }, [
                      vue.renderSlot(_ctx.$slots, "label", {
                        item: _ctx.getLabelSlotItem(_ctx.getOption(_ctx.modelValue)),
                        index: _ctx.getOption(_ctx.modelValue).index,
                        label: _ctx.currentPlaceholder,
                        value: _ctx.modelValue
                      }, () => [
                        _ctx.$slots.itemIcon ? (vue.openBlock(), vue.createElementBlock("div", {
                          key: 0,
                          class: "iconItemWrap"
                        }, [
                          vue.renderSlot(_ctx.$slots, "itemIcon", {
                            item: _ctx.getLabelSlotItem(_ctx.getOption(_ctx.modelValue)),
                            index: _ctx.getOption(_ctx.modelValue).index,
                            label: _ctx.currentPlaceholder,
                            value: _ctx.modelValue
                          }),
                          vue.createElementVNode("span", { class: "itemPlaceholder" }, vue.toDisplayString(_ctx.currentPlaceholder), 1)
                        ])) : (vue.openBlock(), vue.createElementBlock("span", { key: 1 }, vue.toDisplayString(_ctx.currentPlaceholder), 1))
                      ])
                    ], 2)) : vue.createCommentVNode("v-if", true)
                  ], 2),
                  vue.createElementVNode("div", {
                    ref: "suffixRef",
                    class: vue.normalizeClass(_ctx.nsSelect.e("suffix"))
                  }, [
                    vue.createTextVNode(vue.toDisplayString(_ctx.labelSuffix) + " ", 1),
                    _ctx.$slots.info ? vue.renderSlot(_ctx.$slots, "info", { key: 0 }) : vue.createCommentVNode("v-if", true),
                    _ctx.$slots.suffixBeforeIcon ? vue.renderSlot(_ctx.$slots, "suffixBeforeIcon", { key: 1 }) : vue.createCommentVNode("v-if", true),
                    _ctx.iconComponent && !_ctx.showClearBtn && !_ctx.$slots.info ? (vue.openBlock(), vue.createBlock(_component_el_icon, {
                      key: 2,
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsSelect.e("icon"),
                        _ctx.iconReverse
                      ])
                    }, {
                      default: vue.withCtx(() => [
                        (vue.openBlock(), vue.createElementBlock("svg", {
                          width: "24",
                          height: "24",
                          viewBox: "0 0 24 24",
                          xmlns: "http://www.w3.org/2000/svg"
                        }, [
                          vue.createElementVNode("path", { d: "M5.00012 9H19.0001L12.7071 15.293C12.5196 15.4805 12.2653 15.5858 12.0001 15.5858C11.735 15.5858 11.4806 15.4805 11.2931 15.293L5.00012 9Z" })
                        ]))
                      ]),
                      _: 1
                    }, 8, ["class"])) : vue.createCommentVNode("v-if", true),
                    _ctx.showClearBtn && _ctx.clearIcon ? (vue.openBlock(), vue.createBlock(_component_el_icon, {
                      key: 3,
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsSelect.e("icon"),
                        _ctx.nsSelect.e("clear")
                      ]),
                      onClick: _ctx.handleClearClick
                    }, {
                      default: vue.withCtx(() => [
                        (vue.openBlock(), vue.createElementBlock("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "12",
                          height: "12",
                          viewBox: "0 0 12 12",
                          fill: "none"
                        }, [
                          vue.createElementVNode("path", {
                            d: "M9.35349 3.35348L8.64648 2.64648L5.99998 5.29298L3.35348 2.64648L2.64648 3.35348L5.29298 5.99998L2.64648 8.64648L3.35348 9.35349L5.99998 6.70698L8.64648 9.35349L9.35349 8.64648L6.70698 5.99998L9.35349 3.35348Z",
                            fill: "#2A3F4D"
                          })
                        ]))
                      ]),
                      _: 1
                    }, 8, ["class", "onClick"])) : vue.createCommentVNode("v-if", true),
                    _ctx.$slots.suffixAfterIcon ? vue.renderSlot(_ctx.$slots, "suffixAfterIcon", { key: 4 }) : vue.createCommentVNode("v-if", true)
                  ], 2)
                ], 42, ["onClick", "onMousemove", "onMouseleave"])
              ];
            }),
            content: vue.withCtx(() => [
              vue.createVNode(_component_el_select_menu, { ref: "menuRef" }, {
                default: vue.withCtx(() => [
                  _ctx.$slots.header ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 0,
                    class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "header")),
                    onClick: vue.withModifiers(() => {
                    }, ["stop"])
                  }, [
                    vue.renderSlot(_ctx.$slots, "header")
                  ], 10, ["onClick"])) : vue.createCommentVNode("v-if", true),
                  vue.withDirectives(vue.createVNode(_component_el_scrollbar, {
                    id: _ctx.contentId,
                    ref: "scrollbarRef",
                    tag: "ul",
                    "wrap-class": _ctx.nsSelect.be("dropdown", "wrap"),
                    "view-class": _ctx.nsSelect.be("dropdown", "list"),
                    class: vue.normalizeClass([_ctx.nsSelect.is("empty", _ctx.filteredOptionsCount === 0)]),
                    role: "listbox",
                    "aria-label": _ctx.ariaLabel,
                    "aria-orientation": "vertical",
                    onScroll: _ctx.popupScroll
                  }, {
                    default: vue.withCtx(() => [
                      _ctx.visibleOptions.length ? (vue.openBlock(), vue.createElementBlock("div", {
                        key: 0,
                        class: vue.normalizeClass([
                          _ctx.nsSelect.be("dropdown", "section-title"),
                          _ctx.nsSelect.is("selected-section", _ctx.hasVisibleSelectedOptions)
                        ])
                      }, vue.toDisplayString(_ctx.selectionSectionLabel), 3)) : vue.createCommentVNode("v-if", true),
                      _ctx.hasVisibleSelectedOptions && _ctx.hasVisibleUnselectedOptions ? (vue.openBlock(), vue.createElementBlock("div", {
                        key: 1,
                        class: vue.normalizeClass([
                          _ctx.nsSelect.be("dropdown", "section-title"),
                          _ctx.nsSelect.is("unselected-section")
                        ])
                      }, " Unselected ", 2)) : vue.createCommentVNode("v-if", true),
                      _ctx.states.selected.length && _ctx.haveAll ? (vue.openBlock(), vue.createElementBlock("div", {
                        key: 2,
                        class: "select-all-item"
                      }, vue.toDisplayString(_ctx.haveAll), 1)) : vue.createCommentVNode("v-if", true),
                      _ctx.addShowTip && _ctx.filterable ? (vue.openBlock(), vue.createElementBlock("div", {
                        key: 3,
                        class: "select-add-tip"
                      }, vue.toDisplayString(_ctx.addShowTip), 1)) : vue.createCommentVNode("v-if", true),
                      _ctx.showNewOption ? (vue.openBlock(), vue.createBlock(_component_el_option, {
                        key: 4,
                        value: _ctx.states.inputValue,
                        created: true
                      }, null, 8, ["value"])) : vue.createCommentVNode("v-if", true),
                      vue.createVNode(_component_el_options, null, {
                        default: vue.withCtx(() => [
                          vue.renderSlot(_ctx.$slots, "default", {}, () => [
                            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.options, (option, index) => {
                              var _a;
                              return vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: index }, [
                                ((_a = _ctx.getOptions(option)) == null ? void 0 : _a.length) ? (vue.openBlock(), vue.createBlock(_component_el_option_group, {
                                  key: 0,
                                  label: _ctx.getLabel(option),
                                  disabled: _ctx.getDisabled(option)
                                }, {
                                  default: vue.withCtx(() => [
                                    (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.getOptions(option), (item) => {
                                      return vue.openBlock(), vue.createBlock(_component_el_option, vue.mergeProps({
                                        key: _ctx.getValue(item)
                                      }, _ctx.getOptionProps(item)), null, 16);
                                    }), 128))
                                  ]),
                                  _: 2
                                }, 1032, ["label", "disabled"])) : (vue.openBlock(), vue.createBlock(_component_el_option, vue.normalizeProps(vue.mergeProps({ key: 1 }, _ctx.getOptionProps(option))), null, 16))
                              ], 64);
                            }), 128))
                          ])
                        ]),
                        _: 3
                      })
                    ]),
                    _: 3
                  }, 8, ["id", "wrap-class", "view-class", "class", "aria-label", "onScroll"]), [
                    [vue.vShow, (_ctx.states.options.size > 0 || _ctx.addItem) && !_ctx.loading]
                  ]),
                  _ctx.$slots.loading && _ctx.loading ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 1,
                    class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "loading"))
                  }, [
                    vue.renderSlot(_ctx.$slots, "loading")
                  ], 2)) : _ctx.loading || _ctx.filteredOptionsCount === 0 ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 2,
                    class: vue.normalizeClass([
                      _ctx.nsSelect.be("dropdown", "empty"),
                      _ctx.nsSelect.is("no-data", !_ctx.loading && !_ctx.$slots.empty && !_ctx.addItem)
                    ])
                  }, [
                    vue.renderSlot(_ctx.$slots, "empty", {}, () => [
                      !_ctx.addItem ? (vue.openBlock(), vue.createElementBlock("span", { key: 0 }, vue.toDisplayString(_ctx.emptyText), 1)) : (vue.openBlock(), vue.createElementBlock("div", {
                        key: 1,
                        class: "el-select-dropdown__item add-item",
                        onClick: _ctx.handleAddSelect
                      }, [
                        vue.createVNode(_component_el_icon, { color: "#4f566" }, {
                          default: vue.withCtx(() => [
                            (vue.openBlock(), vue.createElementBlock("svg", {
                              width: "12",
                              height: "12",
                              viewBox: "0 0 12 12",
                              xmlns: "http://www.w3.org/2000/svg"
                            }, [
                              vue.createElementVNode("g", { "clip-path": "url(#clip0_743_39597)" }, [
                                vue.createElementVNode("path", { d: "M12 5.25H6.75V0H5.25V5.25H0V6.75H5.25V12H6.75V6.75H12V5.25Z" })
                              ]),
                              vue.createElementVNode("defs", null, [
                                vue.createElementVNode("clipPath", { id: "clip0_743_39597" }, [
                                  vue.createElementVNode("rect", {
                                    width: "12",
                                    height: "12",
                                    fill: "white"
                                  })
                                ])
                              ])
                            ]))
                          ]),
                          _: 1
                        }),
                        vue.createElementVNode("span", { class: "tip" }, vue.toDisplayString(_ctx.states.inputValue), 1)
                      ], 8, ["onClick"]))
                    ])
                  ], 2)) : vue.createCommentVNode("v-if", true),
                  _ctx.showSelectAll && _ctx.multiple && _ctx.visibleOptions.length ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 3,
                    class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "bulk-action")),
                    onClick: vue.withModifiers(_ctx.toggleSelectAll, ["stop"])
                  }, [
                    vue.createVNode(_component_el_checkbox, {
                      "model-value": _ctx.isAllVisibleOptionsSelected,
                      indeterminate: _ctx.isSelectAllIndeterminate,
                      disabled: _ctx.isSelectAllDisabled,
                      onClick: vue.withModifiers(() => {
                      }, ["stop"]),
                      onChange: _ctx.toggleSelectAll
                    }, null, 8, ["model-value", "indeterminate", "disabled", "onClick", "onChange"]),
                    vue.createElementVNode("span", null, vue.toDisplayString(_ctx.selectAllLabel), 1)
                  ], 10, ["onClick"])) : vue.createCommentVNode("v-if", true),
                  _ctx.$slots.footer ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 4,
                    class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "footer")),
                    onClick: vue.withModifiers(() => {
                    }, ["stop"])
                  }, [
                    vue.renderSlot(_ctx.$slots, "footer")
                  ], 10, ["onClick"])) : vue.createCommentVNode("v-if", true)
                ]),
                _: 3
              }, 512)
            ]),
            _: 3
          }, 8, ["visible", "placement", "teleported", "popper-class", "popper-style", "popper-options", "fallback-placements", "effect", "transition", "persistent", "append-to", "offset", "onBeforeShow", "onHide"]),
          _ctx.$slots.append ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 0,
            class: vue.normalizeClass(_ctx.nsSelect.e("append")),
            onMousedown: vue.withModifiers(() => {
            }, ["stop"]),
            onClick: vue.withModifiers(() => {
            }, ["stop"])
          }, [
            vue.renderSlot(_ctx.$slots, "append")
          ], 42, ["onMousedown", "onClick"])) : vue.createCommentVNode("v-if", true)
        ], 2)
      ]),
      _: 3
    }, 8, ["placement", "content", "disabled", "visible"]),
    _ctx.selectionTooltip.visible ? (vue.openBlock(), vue.createBlock(_component_el_tooltip, {
      key: 0,
      visible: _ctx.selectionTooltip.visible,
      "virtual-ref": _ctx.selectionTooltip.reference,
      content: _ctx.selectionTooltip.content,
      "show-after": 0,
      "hide-after": 0,
      transition: "none",
      teleported: _ctx.teleported,
      "append-to": _ctx.appendTo,
      enterable: _ctx.isValidatedTooltip,
      "popper-class": _ctx.isValidatedTooltip ? _ctx.nsSelect.e("validated-tooltip") : "",
      "virtual-triggering": "",
      effect: "light",
      placement: _ctx.isValidatedTooltip ? "top-start" : "top",
      onBeforeShow: ($event) => {
        var _a;
        return (_a = _ctx.floatLabelRef) == null ? void 0 : _a.hide();
      }
    }, vue.createSlots({
      _: 2
    }, [
      _ctx.isValidatedTooltip ? {
        name: "content",
        fn: vue.withCtx(() => [
          vue.createElementVNode("button", {
            type: "button",
            class: vue.normalizeClass(_ctx.nsSelect.e("validated-tooltip-link")),
            onMouseleave: _ctx.hideSelectionTooltip,
            onBlur: _ctx.hideSelectionTooltip,
            onKeydown: vue.withKeys(_ctx.hideSelectionTooltip, ["esc"]),
            onClick: vue.withModifiers(_ctx.handleValidatedTooltipClick, ["stop"])
          }, vue.toDisplayString(_ctx.selectionTooltip.content), 43, ["onMouseleave", "onBlur", "onKeydown", "onClick"])
        ])
      } : void 0
    ]), 1032, ["visible", "virtual-ref", "content", "teleported", "append-to", "enterable", "popper-class", "placement", "onBeforeShow"])) : vue.createCommentVNode("v-if", true)
  ], 16, ["onMouseleave"])), [
    [_directive_click_outside, _ctx.handleSelectClickOutside, _ctx.popperRef]
  ]);
}
var Select = /* @__PURE__ */ pluginVue_exportHelper["default"](_sfc_main, [["render", _sfc_render], ["__file", "select.vue"]]);

exports["default"] = Select;
//# sourceMappingURL=select.js.map
