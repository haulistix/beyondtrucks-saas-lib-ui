import { defineComponent, computed, reactive, toRefs, ref, watch, provide, resolveComponent, resolveDirective, withDirectives, openBlock, createElementBlock, normalizeClass, normalizeStyle, createVNode, withCtx, createElementVNode, withModifiers, createBlock, createSlots, renderSlot, createCommentVNode, toDisplayString, Fragment, renderList, createTextVNode, withKeys, vModelText, vShow, normalizeProps, guardReactiveProps } from 'vue';
import { ElTooltip } from '../../tooltip/index.mjs';
import ElFloatLabel from '../../tooltip/src/float-label.mjs';
import { ElTag } from '../../tag/index.mjs';
import { ElIcon } from '../../icon/index.mjs';
import { ElCheckbox } from '../../checkbox/index.mjs';
import { useFloatingSelection } from '../../select/src/useFloatingSelection.mjs';
import ElSelectMenu from './select-dropdown.mjs';
import useSelect from './useSelect.mjs';
import { useSelectionTooltip } from '../../select/src/useSelectionTooltip.mjs';
import { selectV2Props, selectV2Emits } from './defaults.mjs';
import { selectV2InjectionKey } from './token.mjs';
import _export_sfc from '../../../_virtual/plugin-vue_export-helper.mjs';
import ClickOutside from '../../../directives/click-outside/index.mjs';
import { isArray } from '@vue/shared';
import { useCalcInputWidth } from '../../../hooks/use-calc-input-width/index.mjs';
import { useId } from '../../../hooks/use-id/index.mjs';
import { BORDER_HORIZONTAL_WIDTH } from '../../../constants/form.mjs';

const _sfc_main = defineComponent({
  name: "ElSelectV2",
  components: {
    ElFloatLabel,
    ElSelectMenu,
    ElTag,
    ElTooltip,
    ElIcon,
    ElCheckbox
  },
  directives: { ClickOutside },
  props: selectV2Props,
  emits: selectV2Emits,
  setup(props, { emit }) {
    const modelValue = computed(() => {
      const { modelValue: rawModelValue, multiple } = props;
      const fallback = multiple ? [] : void 0;
      if (isArray(rawModelValue)) {
        return multiple ? rawModelValue : fallback;
      }
      return multiple ? fallback : rawModelValue;
    });
    const API = useSelect(reactive({
      ...toRefs(props),
      modelValue
    }), emit);
    const { floating, floatingMinHeight } = useFloatingSelection(props, API);
    const floatLabelRef = ref();
    const validateError = computed(() => API.validateState.value === "error");
    const isValidatedTooltip = computed(() => props.showValidatedTooltip && !validateError.value);
    const {
      tooltip: selectionTooltip,
      handleMouseMove: handleSelectionMouseMove,
      handleMouseLeave: handleSelectionMouseLeave,
      hide: hideSelectionTooltip
    } = useSelectionTooltip(API.selectionRef, API.collapseItemRef, computed(() => props.multiple), API.hasModelValue, isValidatedTooltip);
    const handleValidatedTooltipClick = () => {
      const item = props.multiple ? API.showTagList.value[selectionTooltip.index] : API.getOption(modelValue.value);
      if (item)
        emit("validated-tooltip-click", item);
    };
    const { calculatorRef, inputStyle } = useCalcInputWidth();
    const contentId = useId();
    const validateMsg = computed(() => (API == null ? void 0 : API.validateMessage.value) || "");
    const showEmptyErrorTooltip = computed(() => props.inputType === "error" && !API.hasModelValue.value);
    const errorTooltipContent = computed(() => {
      if (validateError.value && validateMsg.value)
        return validateMsg.value;
      if (showEmptyErrorTooltip.value)
        return "Required";
      return "";
    });
    const errorTooltipDisabled = computed(() => !errorTooltipContent.value);
    const errorTooltipVisible = ref(false);
    const dropdownPlacement = ref(props.placement);
    const dropdownPlacementModifier = {
      name: "syncErrorTooltipPlacement",
      enabled: true,
      phase: "afterWrite",
      fn: ({ state }) => {
        dropdownPlacement.value = state.placement;
      }
    };
    const dropdownPopperOptions = computed(() => {
      var _a;
      return {
        ...props.popperOptions,
        modifiers: [
          ...(_a = props.popperOptions.modifiers) != null ? _a : [],
          dropdownPlacementModifier
        ]
      };
    });
    const errorTooltipPlacement = computed(() => API.dropdownMenuVisible.value && dropdownPlacement.value.startsWith("top") ? "left-start" : "top-start");
    const handleSelectClick = () => {
      API.toggleMenu();
      errorTooltipVisible.value = !errorTooltipDisabled.value;
    };
    const handleSelectClickOutside = (event) => {
      errorTooltipVisible.value = false;
      API.handleClickOutside(event);
    };
    watch([API.isFocused, errorTooltipDisabled], ([focused, disabled]) => {
      errorTooltipVisible.value = focused && !disabled;
    });
    provide(selectV2InjectionKey, {
      props: reactive({
        ...toRefs(props),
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
    const selectedLabel = computed(() => {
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
      BORDER_HORIZONTAL_WIDTH
    };
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_float_label = resolveComponent("el-float-label");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_select_menu = resolveComponent("el-select-menu");
  const _directive_click_outside = resolveDirective("click-outside");
  return withDirectives((openBlock(), createElementBlock("div", {
    ref: "selectRef",
    class: normalizeClass([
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
    style: normalizeStyle({ minHeight: _ctx.floatingMinHeight }),
    onMouseenter: ($event) => _ctx.states.inputHovering = true,
    onMouseleave: ($event) => _ctx.states.inputHovering = false
  }, [
    createVNode(_component_el_tooltip, {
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
      default: withCtx(() => [
        createElementVNode("div", {
          class: normalizeClass([
            _ctx.nsSelect.e("container"),
            _ctx.nsSelect.is("append", !!_ctx.$slots.append),
            _ctx.nsSelect.is("multiple", _ctx.multiple)
          ])
        }, [
          createVNode(_component_el_tooltip, {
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
            default: withCtx(() => {
              var _a, _b, _c;
              return [
                createElementVNode("div", {
                  ref: "wrapperRef",
                  class: normalizeClass([
                    _ctx.nsSelect.e("wrapper"),
                    _ctx.nsSelect.is("focused", _ctx.isFocused),
                    _ctx.nsSelect.is("all", !!_ctx.haveAll),
                    _ctx.nsSelect.is("hovering", _ctx.states.inputHovering),
                    _ctx.nsSelect.is("filterable", _ctx.filterable),
                    _ctx.nsSelect.is("disabled", _ctx.selectDisabled),
                    _ctx.nsSelect.is("value", _ctx.hasModelValue),
                    _ctx.nsSelect.is("multiple", _ctx.multiple)
                  ]),
                  onClick: withModifiers(_ctx.handleSelectClick, ["prevent"]),
                  onMousemove: _ctx.handleSelectionMouseMove,
                  onMouseleave: _ctx.handleSelectionMouseLeave
                }, [
                  _ctx.floatLabel ? (openBlock(), createBlock(_component_el_float_label, {
                    key: 0,
                    ref: "floatLabelRef",
                    immediate: "",
                    class: normalizeClass(["float-label", {
                      "prefix-label": _ctx.$slots.prefix,
                      "select-visible": _ctx.dropdownMenuVisible || !!_ctx.states.inputValue
                    }]),
                    text: _ctx.placeholder,
                    onBeforeShow: _ctx.hideSelectionTooltip
                  }, createSlots({
                    _: 2
                  }, [
                    _ctx.$slots.labelIcon ? {
                      name: "labelIcon",
                      fn: withCtx(() => [
                        renderSlot(_ctx.$slots, "labelIcon")
                      ])
                    } : void 0
                  ]), 1032, ["text", "class", "onBeforeShow"])) : createCommentVNode("v-if", true),
                  _ctx.$slots.prefix ? (openBlock(), createElementBlock("div", {
                    key: 1,
                    ref: "prefixRef",
                    class: normalizeClass(_ctx.nsSelect.e("prefix"))
                  }, [
                    renderSlot(_ctx.$slots, "prefix")
                  ], 2)) : createCommentVNode("v-if", true),
                  createElementVNode("div", {
                    ref: "selectionRef",
                    class: normalizeClass([
                      _ctx.nsSelect.e("selection"),
                      _ctx.nsSelect.is("near", _ctx.multiple && !_ctx.$slots.prefix && !!_ctx.modelValue.length)
                    ])
                  }, [
                    _ctx.multiple ? renderSlot(_ctx.$slots, "tag", {
                      key: 0,
                      data: _ctx.states.cachedOptions,
                      deleteTag: _ctx.deleteTag,
                      selectDisabled: _ctx.selectDisabled
                    }, () => [
                      _ctx.haveAll && !_ctx.states.cachedOptions.length ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        class: "select-all-tag"
                      }, toDisplayString(_ctx.haveAll), 1)) : createCommentVNode("v-if", true),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.showTagList, (item) => {
                        return openBlock(), createElementBlock("div", {
                          key: _ctx.getValueKey(_ctx.getValue(item)),
                          class: normalizeClass(_ctx.nsSelect.e("selected-item"))
                        }, [
                          createVNode(_component_el_tag, {
                            closable: false,
                            size: _ctx.collapseTagSize,
                            type: _ctx.tagType,
                            effect: _ctx.tagEffect,
                            "disable-transitions": "",
                            style: normalizeStyle(_ctx.tagStyle)
                          }, {
                            default: withCtx(() => [
                              createElementVNode("span", {
                                class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                              }, [
                                renderSlot(_ctx.$slots, "label", {
                                  index: _ctx.getIndex(item),
                                  label: _ctx.getLabel(item),
                                  value: _ctx.getValue(item)
                                }, () => [
                                  createTextVNode(toDisplayString(_ctx.getLabel(item)), 1)
                                ])
                              ], 2)
                            ]),
                            _: 2
                          }, 1032, ["size", "type", "effect", "style"])
                        ], 2);
                      }), 128)),
                      _ctx.collapseTags && _ctx.modelValue.length > _ctx.maxCollapseTags ? (openBlock(), createBlock(_component_el_tooltip, {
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
                        default: withCtx(() => [
                          createElementVNode("div", {
                            ref: "collapseItemRef",
                            class: normalizeClass(_ctx.nsSelect.e("selected-item"))
                          }, [
                            createVNode(_component_el_tag, {
                              closable: false,
                              size: _ctx.collapseTagSize,
                              type: _ctx.tagType,
                              effect: _ctx.tagEffect,
                              style: normalizeStyle(_ctx.collapseTagStyle),
                              "disable-transitions": ""
                            }, {
                              default: withCtx(() => [
                                createElementVNode("span", {
                                  class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                                }, " + " + toDisplayString(_ctx.modelValue.length - _ctx.maxCollapseTags), 3)
                              ]),
                              _: 1
                            }, 8, ["size", "type", "effect", "style"])
                          ], 2)
                        ]),
                        content: withCtx(() => [
                          createElementVNode("div", {
                            ref: "tagMenuRef",
                            class: normalizeClass(_ctx.nsSelect.e("selection"))
                          }, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.collapseTagList, (selected) => {
                              return openBlock(), createElementBlock("div", {
                                key: _ctx.getValueKey(_ctx.getValue(selected)),
                                class: normalizeClass(_ctx.nsSelect.e("selected-item"))
                              }, [
                                createVNode(_component_el_tag, {
                                  class: "in-tooltip",
                                  closable: false,
                                  size: _ctx.collapseTagSize,
                                  type: _ctx.tagType,
                                  effect: _ctx.tagEffect,
                                  "disable-transitions": ""
                                }, {
                                  default: withCtx(() => [
                                    createElementVNode("span", {
                                      class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                                    }, [
                                      renderSlot(_ctx.$slots, "label", {
                                        index: _ctx.getIndex(selected),
                                        label: _ctx.getLabel(selected),
                                        value: _ctx.getValue(selected)
                                      }, () => [
                                        createTextVNode(toDisplayString(_ctx.getLabel(selected)), 1)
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
                      }, 8, ["disabled", "effect", "popper-class", "popper-style", "teleported"])) : createCommentVNode("v-if", true)
                    ]) : createCommentVNode("v-if", true),
                    createElementVNode("div", {
                      class: normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("input-wrapper"),
                        _ctx.nsSelect.is("hidden", !_ctx.filterable)
                      ])
                    }, [
                      withDirectives(createElementVNode("input", {
                        id: _ctx.inputId,
                        ref: "inputRef",
                        "onUpdate:modelValue": ($event) => _ctx.states.inputValue = $event,
                        style: normalizeStyle(_ctx.inputStyle),
                        autocomplete: _ctx.autocomplete,
                        tabindex: _ctx.tabindex,
                        "aria-autocomplete": "none",
                        "aria-haspopup": "listbox",
                        autocapitalize: "off",
                        "aria-expanded": _ctx.expanded,
                        "aria-label": _ctx.ariaLabel,
                        class: normalizeClass([_ctx.nsSelect.e("input"), _ctx.nsSelect.is(_ctx.selectSize)]),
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
                          withKeys(withModifiers(($event) => _ctx.onKeyboardNavigate("backward"), ["stop", "prevent"]), ["up"]),
                          withKeys(withModifiers(($event) => _ctx.onKeyboardNavigate("forward"), ["stop", "prevent"]), ["down"]),
                          withKeys(withModifiers(_ctx.onKeyboardSelect, ["stop", "prevent"]), ["enter"]),
                          withKeys(withModifiers(_ctx.handleEsc, ["stop", "prevent"]), ["esc"]),
                          withKeys(withModifiers(_ctx.handleDel, ["stop"]), ["delete"])
                        ],
                        onClick: withModifiers(_ctx.toggleMenu, ["stop"])
                      }, null, 46, ["id", "onUpdate:modelValue", "autocomplete", "tabindex", "aria-expanded", "aria-label", "disabled", "aria-controls", "aria-activedescendant", "readonly", "name", "onInput", "onCompositionstart", "onCompositionupdate", "onCompositionend", "onKeydown", "onClick"]), [
                        [vModelText, _ctx.states.inputValue]
                      ]),
                      _ctx.filterable ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        ref: "calculatorRef",
                        "aria-hidden": "true",
                        class: normalizeClass(_ctx.nsSelect.e("input-calculator")),
                        textContent: toDisplayString(_ctx.states.inputValue)
                      }, null, 10, ["textContent"])) : createCommentVNode("v-if", true)
                    ], 2),
                    _ctx.shouldShowPlaceholder && (_ctx.hasModelValue || !_ctx.floatLabel) ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("placeholder"),
                        _ctx.nsSelect.is("transparent", !_ctx.hasModelValue || _ctx.expanded && !_ctx.states.inputValue)
                      ])
                    }, [
                      renderSlot(_ctx.$slots, "label", {
                        index: (_b = (_a = _ctx.allOptionsValueMap.get(_ctx.modelValue)) == null ? void 0 : _a.index) != null ? _b : -1,
                        label: _ctx.currentPlaceholder,
                        value: _ctx.modelValue
                      }, () => [
                        createElementVNode("span", null, toDisplayString(_ctx.currentPlaceholder), 1)
                      ])
                    ], 2)) : createCommentVNode("v-if", true)
                  ], 2),
                  createElementVNode("div", {
                    ref: "suffixRef",
                    class: normalizeClass(_ctx.nsSelect.e("suffix"))
                  }, [
                    _ctx.iconComponent ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      ((_c = _ctx.$slots) == null ? void 0 : _c.suffix) ? withDirectives((openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "tip-wrap"
                      }, [
                        renderSlot(_ctx.$slots, "suffix")
                      ], 512)), [
                        [vShow, !_ctx.showClearBtn]
                      ]) : withDirectives((openBlock(), createBlock(_component_el_icon, {
                        key: 1,
                        class: normalizeClass([
                          _ctx.nsSelect.e("caret"),
                          _ctx.nsInput.e("icon"),
                          _ctx.iconReverse
                        ])
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createElementBlock("svg", {
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            xmlns: "http://www.w3.org/2000/svg"
                          }, [
                            createElementVNode("path", { d: "M5.00012 9H19.0001L12.7071 15.293C12.5196 15.4805 12.2653 15.5858 12.0001 15.5858C11.735 15.5858 11.4806 15.4805 11.2931 15.293L5.00012 9Z" })
                          ]))
                        ]),
                        _: 1
                      }, 8, ["class"])), [
                        [vShow, !_ctx.showClearBtn]
                      ])
                    ], 64)) : createCommentVNode("v-if", true),
                    _ctx.showClearBtn && _ctx.clearIcon ? (openBlock(), createBlock(_component_el_icon, {
                      key: 1,
                      class: normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsInput.e("icon"),
                        _ctx.nsSelect.e("clear")
                      ]),
                      onClick: withModifiers(_ctx.handleClear, ["prevent", "stop"])
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock("svg", {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "12",
                          height: "12",
                          viewBox: "0 0 12 12",
                          fill: "none"
                        }, [
                          createElementVNode("path", {
                            d: "M9.35349 3.35348L8.64648 2.64648L5.99998 5.29298L3.35348 2.64648L2.64648 3.35348L5.29298 5.99998L2.64648 8.64648L3.35348 9.35349L5.99998 6.70698L8.64648 9.35349L9.35349 8.64648L6.70698 5.99998L9.35349 3.35348Z",
                            fill: "#2A3F4D"
                          })
                        ]))
                      ]),
                      _: 1
                    }, 8, ["class", "onClick"])) : createCommentVNode("v-if", true)
                  ], 2)
                ], 42, ["onClick", "onMousemove", "onMouseleave"])
              ];
            }),
            content: withCtx(() => [
              createVNode(_component_el_select_menu, {
                id: _ctx.contentId,
                ref: "menuRef",
                data: _ctx.filteredOptions,
                width: _ctx.popperSize - _ctx.BORDER_HORIZONTAL_WIDTH,
                "hovering-index": _ctx.states.hoveringIndex,
                "scrollbar-always-on": _ctx.scrollbarAlwaysOn,
                "aria-label": _ctx.ariaLabel
              }, createSlots({
                default: withCtx((scope) => [
                  renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps(scope)))
                ]),
                _: 2
              }, [
                _ctx.$slots.header || _ctx.multiple && _ctx.modelValue.length && _ctx.haveAll || _ctx.currentOptions.length && !_ctx.hasOptionGroups ? {
                  name: "header",
                  fn: withCtx(() => [
                    _ctx.$slots.header ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(_ctx.nsSelect.be("dropdown", "header")),
                      onClick: withModifiers(() => {
                      }, ["stop"])
                    }, [
                      renderSlot(_ctx.$slots, "header")
                    ], 10, ["onClick"])) : createCommentVNode("v-if", true),
                    _ctx.multiple && _ctx.modelValue.length && _ctx.haveAll ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: "select-all-item"
                    }, toDisplayString(_ctx.haveAll), 1)) : createCommentVNode("v-if", true),
                    _ctx.currentOptions.length && !_ctx.hasOptionGroups ? (openBlock(), createElementBlock("div", {
                      key: 2,
                      class: normalizeClass(_ctx.nsSelect.be("dropdown", "section-title"))
                    }, toDisplayString(_ctx.selectionSectionLabel), 3)) : createCommentVNode("v-if", true)
                  ])
                } : void 0,
                _ctx.$slots.loading && _ctx.loading ? {
                  name: "loading",
                  fn: withCtx(() => [
                    createElementVNode("div", {
                      class: normalizeClass(_ctx.nsSelect.be("dropdown", "loading"))
                    }, [
                      renderSlot(_ctx.$slots, "loading")
                    ], 2)
                  ])
                } : _ctx.loading || _ctx.filteredOptions.length === 0 ? {
                  name: "empty",
                  fn: withCtx(() => [
                    createElementVNode("div", {
                      class: normalizeClass([
                        _ctx.nsSelect.be("dropdown", "empty"),
                        _ctx.nsSelect.is("no-data", !_ctx.loading && !_ctx.$slots.empty)
                      ])
                    }, [
                      renderSlot(_ctx.$slots, "empty", {}, () => [
                        createElementVNode("span", null, toDisplayString(_ctx.emptyText), 1)
                      ])
                    ], 2)
                  ])
                } : void 0,
                _ctx.$slots.footer || _ctx.showSelectAll && _ctx.multiple && _ctx.currentOptions.length ? {
                  name: "footer",
                  fn: withCtx(() => [
                    _ctx.showSelectAll && _ctx.multiple && _ctx.currentOptions.length ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(_ctx.nsSelect.be("dropdown", "bulk-action")),
                      onClick: withModifiers(_ctx.toggleSelectAll, ["stop"])
                    }, [
                      createVNode(_component_el_checkbox, {
                        "model-value": _ctx.isAllVisibleOptionsSelected,
                        indeterminate: _ctx.isSelectAllIndeterminate,
                        disabled: _ctx.isSelectAllDisabled,
                        onClick: withModifiers(() => {
                        }, ["stop"]),
                        onChange: _ctx.toggleSelectAll
                      }, null, 8, ["model-value", "indeterminate", "disabled", "onClick", "onChange"]),
                      createElementVNode("span", null, toDisplayString(_ctx.selectAllLabel), 1)
                    ], 10, ["onClick"])) : createCommentVNode("v-if", true),
                    _ctx.$slots.footer ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: normalizeClass(_ctx.nsSelect.be("dropdown", "footer")),
                      onClick: withModifiers(() => {
                      }, ["stop"])
                    }, [
                      renderSlot(_ctx.$slots, "footer")
                    ], 10, ["onClick"])) : createCommentVNode("v-if", true)
                  ])
                } : void 0
              ]), 1032, ["id", "data", "width", "hovering-index", "scrollbar-always-on", "aria-label"])
            ]),
            _: 3
          }, 8, ["visible", "teleported", "popper-class", "popper-style", "popper-options", "fallback-placements", "effect", "placement", "transition", "persistent", "append-to", "show-arrow", "offset", "onBeforeShow", "onHide"]),
          _ctx.$slots.append ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(_ctx.nsSelect.e("append")),
            onMousedown: withModifiers(() => {
            }, ["stop"]),
            onClick: withModifiers(() => {
            }, ["stop"])
          }, [
            renderSlot(_ctx.$slots, "append")
          ], 42, ["onMousedown", "onClick"])) : createCommentVNode("v-if", true)
        ], 2)
      ]),
      _: 3
    }, 8, ["placement", "content", "disabled", "visible"]),
    _ctx.selectionTooltip.visible ? (openBlock(), createBlock(_component_el_tooltip, {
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
    }, createSlots({
      _: 2
    }, [
      _ctx.isValidatedTooltip ? {
        name: "content",
        fn: withCtx(() => [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(_ctx.nsSelect.e("validated-tooltip-link")),
            onMouseleave: _ctx.hideSelectionTooltip,
            onBlur: _ctx.hideSelectionTooltip,
            onKeydown: withKeys(_ctx.hideSelectionTooltip, ["esc"]),
            onClick: withModifiers(_ctx.handleValidatedTooltipClick, ["stop"])
          }, toDisplayString(_ctx.selectionTooltip.content), 43, ["onMouseleave", "onBlur", "onKeydown", "onClick"])
        ])
      } : void 0
    ]), 1032, ["visible", "virtual-ref", "content", "teleported", "append-to", "enterable", "popper-class", "placement", "onBeforeShow"])) : createCommentVNode("v-if", true)
  ], 46, ["onMouseenter", "onMouseleave"])), [
    [_directive_click_outside, _ctx.handleSelectClickOutside, _ctx.popperRef]
  ]);
}
var Select = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "select.vue"]]);

export { Select as default };
//# sourceMappingURL=select.mjs.map
