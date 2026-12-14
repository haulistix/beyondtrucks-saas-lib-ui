'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var vue = require('vue');
var index$1 = require('../../tooltip/index.js');
var floatLabel = require('../../tooltip/src/float-label.js');
var index = require('../../tag/index.js');
var index$2 = require('../../icon/index.js');
var index$3 = require('../../checkbox/index.js');
var useFloatingSelection = require('../../select/src/useFloatingSelection.js');
var selectDropdown = require('./select-dropdown.js');
var useSelect = require('./useSelect.js');
var useSelectionTooltip = require('../../select/src/useSelectionTooltip.js');
var defaults = require('./defaults.js');
var token = require('./token.js');
var pluginVue_exportHelper = require('../../../_virtual/plugin-vue_export-helper.js');
var index$4 = require('../../../directives/click-outside/index.js');
var shared = require('@vue/shared');
var index$5 = require('../../../hooks/use-calc-input-width/index.js');
var index$6 = require('../../../hooks/use-id/index.js');
var form = require('../../../constants/form.js');

const _sfc_main = vue.defineComponent({
  name: "ElSelectV2",
  components: {
    ElFloatLabel: floatLabel["default"],
    ElSelectMenu: selectDropdown["default"],
    ElTag: index.ElTag,
    ElTooltip: index$1.ElTooltip,
    ElIcon: index$2.ElIcon,
    ElCheckbox: index$3.ElCheckbox
  },
  directives: { ClickOutside: index$4["default"] },
  props: defaults.selectV2Props,
  emits: defaults.selectV2Emits,
  setup(props, { emit }) {
    const modelValue = vue.computed(() => {
      const { modelValue: rawModelValue, multiple } = props;
      const fallback = multiple ? [] : void 0;
      if (shared.isArray(rawModelValue)) {
        return multiple ? rawModelValue : fallback;
      }
      return multiple ? fallback : rawModelValue;
    });
    const API = useSelect["default"](vue.reactive({
      ...vue.toRefs(props),
      modelValue
    }), emit);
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
      const item = props.multiple ? API.showTagList.value[selectionTooltip.index] : API.getOption(modelValue.value);
      if (item)
        emit("validated-tooltip-click", item);
    };
    const { calculatorRef, inputStyle } = index$5.useCalcInputWidth();
    const contentId = index$6.useId();
    const validateMsg = vue.computed(() => (API == null ? void 0 : API.validateMessage.value) || "");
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
    vue.provide(token.selectV2InjectionKey, {
      props: vue.reactive({
        ...vue.toRefs(props),
        height: API.popupHeight,
        modelValue
      }),
      expanded: API.expanded,
      tooltipRef: API.tooltipRef,
      contentId,
      onSelect: API.onSelect,
      onHover: API.onHover,
      onKeyboardNavigate: API.onKeyboardNavigate,
      onKeyboardSelect: API.onKeyboardSelect
    });
    const selectedLabel = vue.computed(() => {
      if (!props.multiple) {
        return API.states.selectedLabel;
      }
      return API.states.cachedOptions.map((i) => API.getLabel(i));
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
      contentId,
      BORDER_HORIZONTAL_WIDTH: form.BORDER_HORIZONTAL_WIDTH
    };
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_float_label = vue.resolveComponent("el-float-label");
  const _component_el_tag = vue.resolveComponent("el-tag");
  const _component_el_tooltip = vue.resolveComponent("el-tooltip");
  const _component_el_icon = vue.resolveComponent("el-icon");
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
    onMouseenter: ($event) => _ctx.states.inputHovering = true,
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
            teleported: _ctx.teleported,
            "popper-class": [_ctx.nsSelect.e("popper"), _ctx.popperClass],
            "popper-style": _ctx.popperStyle,
            "gpu-acceleration": false,
            "stop-popper-mouse-event": false,
            "popper-options": _ctx.dropdownPopperOptions,
            "fallback-placements": _ctx.fallbackPlacements,
            effect: _ctx.effect,
            placement: _ctx.placement,
            pure: "",
            transition: `${_ctx.nsSelect.namespace.value}-zoom-in-top`,
            trigger: "click",
            persistent: _ctx.persistent,
            "append-to": _ctx.appendTo,
            "show-arrow": _ctx.showArrow,
            offset: _ctx.offset,
            onBeforeShow: _ctx.handleMenuEnter,
            onHide: ($event) => _ctx.states.isBeforeHide = false
          }, {
            default: vue.withCtx(() => {
              var _a, _b, _c;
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
                      "select-visible": _ctx.dropdownMenuVisible || !!_ctx.states.inputValue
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
                      _ctx.nsSelect.is("near", _ctx.multiple && !_ctx.$slots.prefix && !!_ctx.modelValue.length)
                    ])
                  }, [
                    _ctx.multiple ? vue.renderSlot(_ctx.$slots, "tag", {
                      key: 0,
                      data: _ctx.states.cachedOptions,
                      deleteTag: _ctx.deleteTag,
                      selectDisabled: _ctx.selectDisabled
                    }, () => [
                      _ctx.haveAll && !_ctx.states.cachedOptions.length ? (vue.openBlock(), vue.createElementBlock("span", {
                        key: 0,
                        class: "select-all-tag"
                      }, vue.toDisplayString(_ctx.haveAll), 1)) : vue.createCommentVNode("v-if", true),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.showTagList, (item) => {
                        return vue.openBlock(), vue.createElementBlock("div", {
                          key: _ctx.getValueKey(_ctx.getValue(item)),
                          class: vue.normalizeClass(_ctx.nsSelect.e("selected-item"))
                        }, [
                          vue.createVNode(_component_el_tag, {
                            closable: false,
                            size: _ctx.collapseTagSize,
                            type: _ctx.tagType,
                            effect: _ctx.tagEffect,
                            "disable-transitions": "",
                            style: vue.normalizeStyle(_ctx.tagStyle)
                          }, {
                            default: vue.withCtx(() => [
                              vue.createElementVNode("span", {
                                class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                              }, [
                                vue.renderSlot(_ctx.$slots, "label", {
                                  index: _ctx.getIndex(item),
                                  label: _ctx.getLabel(item),
                                  value: _ctx.getValue(item)
                                }, () => [
                                  vue.createTextVNode(vue.toDisplayString(_ctx.getLabel(item)), 1)
                                ])
                              ], 2)
                            ]),
                            _: 2
                          }, 1032, ["size", "type", "effect", "style"])
                        ], 2);
                      }), 128)),
                      _ctx.collapseTags && _ctx.modelValue.length > _ctx.maxCollapseTags ? (vue.openBlock(), vue.createBlock(_component_el_tooltip, {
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
                              style: vue.normalizeStyle(_ctx.collapseTagStyle),
                              "disable-transitions": ""
                            }, {
                              default: vue.withCtx(() => [
                                vue.createElementVNode("span", {
                                  class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                                }, " + " + vue.toDisplayString(_ctx.modelValue.length - _ctx.maxCollapseTags), 3)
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
                            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(_ctx.collapseTagList, (selected) => {
                              return vue.openBlock(), vue.createElementBlock("div", {
                                key: _ctx.getValueKey(_ctx.getValue(selected)),
                                class: vue.normalizeClass(_ctx.nsSelect.e("selected-item"))
                              }, [
                                vue.createVNode(_component_el_tag, {
                                  class: "in-tooltip",
                                  closable: false,
                                  size: _ctx.collapseTagSize,
                                  type: _ctx.tagType,
                                  effect: _ctx.tagEffect,
                                  "disable-transitions": ""
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createElementVNode("span", {
                                      class: vue.normalizeClass(_ctx.nsSelect.e("tags-text"))
                                    }, [
                                      vue.renderSlot(_ctx.$slots, "label", {
                                        index: _ctx.getIndex(selected),
                                        label: _ctx.getLabel(selected),
                                        value: _ctx.getValue(selected)
                                      }, () => [
                                        vue.createTextVNode(vue.toDisplayString(_ctx.getLabel(selected)), 1)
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
                        style: vue.normalizeStyle(_ctx.inputStyle),
                        autocomplete: _ctx.autocomplete,
                        tabindex: _ctx.tabindex,
                        "aria-autocomplete": "none",
                        "aria-haspopup": "listbox",
                        autocapitalize: "off",
                        "aria-expanded": _ctx.expanded,
                        "aria-label": _ctx.ariaLabel,
                        class: vue.normalizeClass([_ctx.nsSelect.e("input"), _ctx.nsSelect.is(_ctx.selectSize)]),
                        disabled: _ctx.selectDisabled,
                        role: "combobox",
                        "aria-controls": _ctx.contentId,
                        "aria-activedescendant": _ctx.states.hoveringIndex >= 0 ? `${_ctx.contentId}-${_ctx.states.hoveringIndex}` : "",
                        readonly: !_ctx.filterable,
                        spellcheck: "false",
                        type: "text",
                        name: _ctx.name,
                        onInput: _ctx.onInput,
                        onCompositionstart: _ctx.handleCompositionStart,
                        onCompositionupdate: _ctx.handleCompositionUpdate,
                        onCompositionend: _ctx.handleCompositionEnd,
                        onKeydown: [
                          vue.withKeys(vue.withModifiers(($event) => _ctx.onKeyboardNavigate("backward"), ["stop", "prevent"]), ["up"]),
                          vue.withKeys(vue.withModifiers(($event) => _ctx.onKeyboardNavigate("forward"), ["stop", "prevent"]), ["down"]),
                          vue.withKeys(vue.withModifiers(_ctx.onKeyboardSelect, ["stop", "prevent"]), ["enter"]),
                          vue.withKeys(vue.withModifiers(_ctx.handleEsc, ["stop", "prevent"]), ["esc"]),
                          vue.withKeys(vue.withModifiers(_ctx.handleDel, ["stop"]), ["delete"])
                        ],
                        onClick: vue.withModifiers(_ctx.toggleMenu, ["stop"])
                      }, null, 46, ["id", "onUpdate:modelValue", "autocomplete", "tabindex", "aria-expanded", "aria-label", "disabled", "aria-controls", "aria-activedescendant", "readonly", "name", "onInput", "onCompositionstart", "onCompositionupdate", "onCompositionend", "onKeydown", "onClick"]), [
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
                    _ctx.shouldShowPlaceholder && (_ctx.hasModelValue || !_ctx.floatLabel) ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 1,
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("placeholder"),
                        _ctx.nsSelect.is("transparent", !_ctx.hasModelValue || _ctx.expanded && !_ctx.states.inputValue)
                      ])
                    }, [
                      vue.renderSlot(_ctx.$slots, "label", {
                        index: (_b = (_a = _ctx.allOptionsValueMap.get(_ctx.modelValue)) == null ? void 0 : _a.index) != null ? _b : -1,
                        label: _ctx.currentPlaceholder,
                        value: _ctx.modelValue
                      }, () => [
                        vue.createElementVNode("span", null, vue.toDisplayString(_ctx.currentPlaceholder), 1)
                      ])
                    ], 2)) : vue.createCommentVNode("v-if", true)
                  ], 2),
                  vue.createElementVNode("div", {
                    ref: "suffixRef",
                    class: vue.normalizeClass(_ctx.nsSelect.e("suffix"))
                  }, [
                    _ctx.iconComponent ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
                      ((_c = _ctx.$slots) == null ? void 0 : _c.suffix) ? vue.withDirectives((vue.openBlock(), vue.createElementBlock("div", {
                        key: 0,
                        class: "tip-wrap"
                      }, [
                        vue.renderSlot(_ctx.$slots, "suffix")
                      ], 512)), [
                        [vue.vShow, !_ctx.showClearBtn]
                      ]) : vue.withDirectives((vue.openBlock(), vue.createBlock(_component_el_icon, {
                        key: 1,
                        class: vue.normalizeClass([
                          _ctx.nsSelect.e("caret"),
                          _ctx.nsInput.e("icon"),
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
                      }, 8, ["class"])), [
                        [vue.vShow, !_ctx.showClearBtn]
                      ])
                    ], 64)) : vue.createCommentVNode("v-if", true),
                    _ctx.showClearBtn && _ctx.clearIcon ? (vue.openBlock(), vue.createBlock(_component_el_icon, {
                      key: 1,
                      class: vue.normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsInput.e("icon"),
                        _ctx.nsSelect.e("clear")
                      ]),
                      onClick: vue.withModifiers(_ctx.handleClear, ["prevent", "stop"])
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
                    }, 8, ["class", "onClick"])) : vue.createCommentVNode("v-if", true)
                  ], 2)
                ], 42, ["onClick", "onMousemove", "onMouseleave"])
              ];
            }),
            content: vue.withCtx(() => [
              vue.createVNode(_component_el_select_menu, {
                id: _ctx.contentId,
                ref: "menuRef",
                data: _ctx.filteredOptions,
                width: _ctx.popperSize - _ctx.BORDER_HORIZONTAL_WIDTH,
                "hovering-index": _ctx.states.hoveringIndex,
                "scrollbar-always-on": _ctx.scrollbarAlwaysOn,
                "aria-label": _ctx.ariaLabel
              }, vue.createSlots({
                default: vue.withCtx((scope) => [
                  vue.renderSlot(_ctx.$slots, "default", vue.normalizeProps(vue.guardReactiveProps(scope)))
                ]),
                _: 2
              }, [
                _ctx.$slots.header || _ctx.multiple && _ctx.modelValue.length && _ctx.haveAll || _ctx.currentOptions.length && !_ctx.hasOptionGroups ? {
                  name: "header",
                  fn: vue.withCtx(() => [
                    _ctx.$slots.header ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 0,
                      class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "header")),
                      onClick: vue.withModifiers(() => {
                      }, ["stop"])
                    }, [
                      vue.renderSlot(_ctx.$slots, "header")
                    ], 10, ["onClick"])) : vue.createCommentVNode("v-if", true),
                    _ctx.multiple && _ctx.modelValue.length && _ctx.haveAll ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 1,
                      class: "select-all-item"
                    }, vue.toDisplayString(_ctx.haveAll), 1)) : vue.createCommentVNode("v-if", true),
                    _ctx.currentOptions.length && !_ctx.hasOptionGroups ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 2,
                      class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "section-title"))
                    }, vue.toDisplayString(_ctx.selectionSectionLabel), 3)) : vue.createCommentVNode("v-if", true)
                  ])
                } : void 0,
                _ctx.$slots.loading && _ctx.loading ? {
                  name: "loading",
                  fn: vue.withCtx(() => [
                    vue.createElementVNode("div", {
                      class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "loading"))
                    }, [
                      vue.renderSlot(_ctx.$slots, "loading")
                    ], 2)
                  ])
                } : _ctx.loading || _ctx.filteredOptions.length === 0 ? {
                  name: "empty",
                  fn: vue.withCtx(() => [
                    vue.createElementVNode("div", {
                      class: vue.normalizeClass([
                        _ctx.nsSelect.be("dropdown", "empty"),
                        _ctx.nsSelect.is("no-data", !_ctx.loading && !_ctx.$slots.empty)
                      ])
                    }, [
                      vue.renderSlot(_ctx.$slots, "empty", {}, () => [
                        vue.createElementVNode("span", null, vue.toDisplayString(_ctx.emptyText), 1)
                      ])
                    ], 2)
                  ])
                } : void 0,
                _ctx.$slots.footer || _ctx.showSelectAll && _ctx.multiple && _ctx.currentOptions.length ? {
                  name: "footer",
                  fn: vue.withCtx(() => [
                    _ctx.showSelectAll && _ctx.multiple && _ctx.currentOptions.length ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 0,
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
                      key: 1,
                      class: vue.normalizeClass(_ctx.nsSelect.be("dropdown", "footer")),
                      onClick: vue.withModifiers(() => {
                      }, ["stop"])
                    }, [
                      vue.renderSlot(_ctx.$slots, "footer")
                    ], 10, ["onClick"])) : vue.createCommentVNode("v-if", true)
                  ])
                } : void 0
              ]), 1032, ["id", "data", "width", "hovering-index", "scrollbar-always-on", "aria-label"])
            ]),
            _: 3
          }, 8, ["visible", "teleported", "popper-class", "popper-style", "popper-options", "fallback-placements", "effect", "placement", "transition", "persistent", "append-to", "show-arrow", "offset", "onBeforeShow", "onHide"]),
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
  ], 46, ["onMouseenter", "onMouseleave"])), [
    [_directive_click_outside, _ctx.handleSelectClickOutside, _ctx.popperRef]
  ]);
}
var Select = /* @__PURE__ */ pluginVue_exportHelper["default"](_sfc_main, [["render", _sfc_render], ["__file", "select.vue"]]);

exports["default"] = Select;
//# sourceMappingURL=select.js.map
