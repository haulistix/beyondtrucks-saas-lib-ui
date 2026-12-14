import { defineComponent, getCurrentInstance, computed, reactive, toRefs, ref, watch, provide, onBeforeUnmount, resolveComponent, resolveDirective, withDirectives, openBlock, createElementBlock, normalizeClass, normalizeStyle, toHandlerKey, createVNode, withCtx, createElementVNode, withModifiers, createBlock, createSlots, renderSlot, createCommentVNode, toDisplayString, Fragment, renderList, createTextVNode, withKeys, vModelText, mergeProps, normalizeProps, vShow } from 'vue';
import { ElTooltip } from '../../tooltip/index.mjs';
import ElFloatLabel from '../../tooltip/src/float-label.mjs';
import { ElScrollbar } from '../../scrollbar/index.mjs';
import { ElTag } from '../../tag/index.mjs';
import { ElIcon } from '../../icon/index.mjs';
import { ElCheckbox } from '../../checkbox/index.mjs';
import { useProps } from '../../select-v2/src/useProps.mjs';
import Option from './option2.mjs';
import ElSelectMenu from './select-dropdown.mjs';
import { useSelect } from './useSelect.mjs';
import { useFloatingSelection } from './useFloatingSelection.mjs';
import { useSelectionTooltip } from './useSelectionTooltip.mjs';
import { selectKey } from './token.mjs';
import ElOptions from './options.mjs';
import { selectProps } from './select.mjs';
import OptionGroup from './option-group.mjs';
import _export_sfc from '../../../_virtual/plugin-vue_export-helper.mjs';
import ClickOutside from '../../../directives/click-outside/index.mjs';
import { useCalcInputWidth } from '../../../hooks/use-calc-input-width/index.mjs';
import { UPDATE_MODEL_EVENT, CHANGE_EVENT } from '../../../constants/event.mjs';
import { isArray, isObject } from '@vue/shared';
import { isEmpty } from '../../../utils/types.mjs';
import { flattedChildren } from '../../../utils/vue/vnode.mjs';

const COMPONENT_NAME = "ElSelect";
const _sfc_main = defineComponent({
  name: COMPONENT_NAME,
  componentName: COMPONENT_NAME,
  components: {
    ElFloatLabel,
    ElSelectMenu,
    ElOption: Option,
    ElOptions,
    ElOptionGroup: OptionGroup,
    ElTag,
    ElScrollbar,
    ElTooltip,
    ElIcon,
    ElCheckbox
  },
  directives: { ClickOutside },
  props: selectProps,
  emits: [
    UPDATE_MODEL_EVENT,
    CHANGE_EVENT,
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
    const instance = getCurrentInstance();
    const originalWarnHandler = instance.appContext.config.warnHandler;
    instance.appContext.config.warnHandler = (...args) => {
      if (!args[0] || args[0].includes('Slot "default" invoked outside of the render function')) {
        return;
      }
      console.warn(...args);
    };
    const modelValue = computed(() => {
      const { modelValue: rawModelValue, multiple } = props;
      const fallback = multiple ? [] : void 0;
      if (isArray(rawModelValue)) {
        return multiple ? rawModelValue : fallback;
      }
      return multiple ? fallback : rawModelValue;
    });
    const _props = reactive({
      ...toRefs(props),
      modelValue
    });
    const API = useSelect(_props, emit);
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
      const selected = API.states.selected[selectionTooltip.index];
      if (selected)
        emit("validated-tooltip-click", API.getLabelSlotItem(selected));
    };
    const { calculatorRef, inputStyle } = useCalcInputWidth();
    const { getLabel, getValue, getOptions, getDisabled, getTip } = useProps(props);
    const validateMsg = computed(() => {
      var _a;
      return String((_a = API == null ? void 0 : API.validateMessage.value) != null ? _a : "");
    });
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
      const children = flattedChildren(vnodes || []);
      children.forEach((item) => {
        var _a;
        if (isObject(item) && (item.type.name === "ElOption" || item.type.name === "ElTree")) {
          const _name = item.type.name;
          if (_name === "ElTree") {
            const treeData = ((_a = item.props) == null ? void 0 : _a.data) || [];
            const flatData = flatTreeSelectData(treeData);
            flatData.forEach((treeItem) => {
              treeItem.rawOption = treeItem;
              treeItem.currentLabel = treeItem.label || (isObject(treeItem.value) ? "" : treeItem.value);
              API.onOptionCreate(treeItem);
            });
          } else if (_name === "ElOption") {
            const obj = { ...item.props };
            obj.currentLabel = obj.label || (isObject(obj.value) ? "" : obj.value);
            API.onOptionCreate(obj);
          }
        }
      });
    };
    watch(() => {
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
    provide(selectKey, reactive({
      props: _props,
      states: API.states,
      selectRef: API.selectRef,
      optionsArray: API.optionsArray,
      setSelected: API.setSelected,
      handleOptionSelect: API.handleOptionSelect,
      onOptionCreate: API.onOptionCreate,
      onOptionDestroy: API.onOptionDestroy
    }));
    const selectedLabel = computed(() => {
      if (!props.multiple) {
        return API.states.selectedLabel;
      }
      return API.states.selected.map((i) => i.currentLabel);
    });
    onBeforeUnmount(() => {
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
      isEmpty,
      getValue,
      getOptions,
      getDisabled,
      getOptionProps
    };
  }
});
function _sfc_render(_ctx, _cache) {
  const _component_el_float_label = resolveComponent("el-float-label");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_option_group = resolveComponent("el-option-group");
  const _component_el_options = resolveComponent("el-options");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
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
    [toHandlerKey(_ctx.mouseEnterEventName)]: ($event) => _ctx.states.inputHovering = true,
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
            default: withCtx(() => {
              var _a;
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
                      "select-visible": _ctx.dropdownMenuVisible || !_ctx.isEmpty(_ctx.states.inputValue)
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
                      _ctx.nsSelect.is("near", _ctx.multiple && !_ctx.$slots.prefix && !!_ctx.states.selected.length)
                    ])
                  }, [
                    _ctx.multiple ? renderSlot(_ctx.$slots, "tag", {
                      key: 0,
                      data: _ctx.states.selected,
                      deleteTag: _ctx.deleteTag,
                      selectDisabled: _ctx.selectDisabled
                    }, () => [
                      _ctx.haveAll && !_ctx.states.selected.length ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        class: "select-all-tag"
                      }, toDisplayString(_ctx.haveAll), 1)) : createCommentVNode("v-if", true),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.showTagList, (item) => {
                        return openBlock(), createElementBlock("div", {
                          key: _ctx.getValueKey(item),
                          class: normalizeClass(_ctx.nsSelect.e("selected-item"))
                        }, [
                          createVNode(_component_el_tag, {
                            closable: false,
                            size: _ctx.collapseTagSize,
                            type: _ctx.tagType,
                            effect: _ctx.tagEffect,
                            "disable-transitions": "",
                            style: normalizeStyle(_ctx.tagStyle),
                            round: ""
                          }, {
                            default: withCtx(() => [
                              createElementVNode("span", {
                                class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                              }, [
                                renderSlot(_ctx.$slots, "label", {
                                  item: _ctx.getLabelSlotItem(item),
                                  index: item.index,
                                  label: item.currentLabel,
                                  value: item.value
                                }, () => [
                                  createTextVNode(toDisplayString(item.currentLabel), 1)
                                ])
                              ], 2)
                            ]),
                            _: 2
                          }, 1032, ["size", "type", "effect", "style"])
                        ], 2);
                      }), 128)),
                      _ctx.collapseTags && _ctx.states.selected.length > _ctx.maxCollapseTags ? (openBlock(), createBlock(_component_el_tooltip, {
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
                              "disable-transitions": "",
                              style: normalizeStyle(_ctx.collapseTagStyle),
                              round: ""
                            }, {
                              default: withCtx(() => [
                                createElementVNode("span", {
                                  class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                                }, " + " + toDisplayString(_ctx.states.selected.length - _ctx.maxCollapseTags), 3)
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
                            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.collapseTagList, (item) => {
                              return openBlock(), createElementBlock("div", {
                                key: _ctx.getValueKey(item),
                                class: normalizeClass(_ctx.nsSelect.e("selected-item"))
                              }, [
                                createVNode(_component_el_tag, {
                                  class: "in-tooltip",
                                  closable: false,
                                  size: _ctx.collapseTagSize,
                                  type: _ctx.tagType,
                                  effect: _ctx.tagEffect,
                                  "disable-transitions": "",
                                  round: ""
                                }, {
                                  default: withCtx(() => [
                                    createElementVNode("span", {
                                      class: normalizeClass(_ctx.nsSelect.e("tags-text"))
                                    }, [
                                      renderSlot(_ctx.$slots, "label", {
                                        item: _ctx.getLabelSlotItem(item),
                                        index: item.index,
                                        label: item.currentLabel,
                                        value: item.value
                                      }, () => [
                                        createTextVNode(toDisplayString(item.currentLabel), 1)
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
                        type: "text",
                        name: _ctx.name,
                        class: normalizeClass([_ctx.nsSelect.e("input"), _ctx.nsSelect.is(_ctx.selectSize)]),
                        disabled: _ctx.selectDisabled,
                        autocomplete: _ctx.autocomplete,
                        maxlength: _ctx.filterMaxLength,
                        style: normalizeStyle(_ctx.inputStyle),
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
                          withKeys(withModifiers(($event) => _ctx.navigateOptions("next"), ["stop", "prevent"]), ["down"]),
                          withKeys(withModifiers(($event) => _ctx.navigateOptions("prev"), ["stop", "prevent"]), ["up"]),
                          withKeys(withModifiers(_ctx.handleEsc, ["stop", "prevent"]), ["esc"]),
                          withKeys(withModifiers(_ctx.selectOption, ["stop", "prevent"]), ["enter"]),
                          withKeys(withModifiers(_ctx.deletePrevTag, ["stop"]), ["delete"])
                        ],
                        onCompositionstart: _ctx.handleCompositionStart,
                        onCompositionupdate: _ctx.handleCompositionUpdate,
                        onCompositionend: _ctx.handleCompositionEnd,
                        onInput: _ctx.onInput,
                        onClick: withModifiers(_ctx.toggleMenu, ["stop"])
                      }, null, 46, ["id", "onUpdate:modelValue", "name", "disabled", "autocomplete", "maxlength", "tabindex", "readonly", "aria-activedescendant", "aria-controls", "aria-expanded", "aria-label", "onKeydown", "onCompositionstart", "onCompositionupdate", "onCompositionend", "onInput", "onClick"]), [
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
                    !_ctx.floatLabel && !_ctx.states.inputValue || _ctx.shouldShowPlaceholder && _ctx.hasModelValue ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: normalizeClass([
                        _ctx.nsSelect.e("selected-item"),
                        _ctx.nsSelect.e("placeholder"),
                        _ctx.nsSelect.is("transparent", !_ctx.hasModelValue || _ctx.expanded && !_ctx.states.inputValue)
                      ])
                    }, [
                      renderSlot(_ctx.$slots, "label", {
                        item: _ctx.getLabelSlotItem(_ctx.getOption(_ctx.modelValue)),
                        index: _ctx.getOption(_ctx.modelValue).index,
                        label: _ctx.currentPlaceholder,
                        value: _ctx.modelValue
                      }, () => [
                        _ctx.$slots.itemIcon ? (openBlock(), createElementBlock("div", {
                          key: 0,
                          class: "iconItemWrap"
                        }, [
                          renderSlot(_ctx.$slots, "itemIcon", {
                            item: _ctx.getLabelSlotItem(_ctx.getOption(_ctx.modelValue)),
                            index: _ctx.getOption(_ctx.modelValue).index,
                            label: _ctx.currentPlaceholder,
                            value: _ctx.modelValue
                          }),
                          createElementVNode("span", { class: "itemPlaceholder" }, toDisplayString(_ctx.currentPlaceholder), 1)
                        ])) : (openBlock(), createElementBlock("span", { key: 1 }, toDisplayString(_ctx.currentPlaceholder), 1))
                      ])
                    ], 2)) : createCommentVNode("v-if", true)
                  ], 2),
                  createElementVNode("div", {
                    ref: "suffixRef",
                    class: normalizeClass(_ctx.nsSelect.e("suffix"))
                  }, [
                    createTextVNode(toDisplayString(_ctx.labelSuffix) + " ", 1),
                    _ctx.$slots.info ? renderSlot(_ctx.$slots, "info", { key: 0 }) : createCommentVNode("v-if", true),
                    _ctx.$slots.suffixBeforeIcon ? renderSlot(_ctx.$slots, "suffixBeforeIcon", { key: 1 }) : createCommentVNode("v-if", true),
                    _ctx.iconComponent && !_ctx.showClearBtn && !_ctx.$slots.info ? (openBlock(), createBlock(_component_el_icon, {
                      key: 2,
                      class: normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsSelect.e("icon"),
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
                    }, 8, ["class"])) : createCommentVNode("v-if", true),
                    _ctx.showClearBtn && _ctx.clearIcon ? (openBlock(), createBlock(_component_el_icon, {
                      key: 3,
                      class: normalizeClass([
                        _ctx.nsSelect.e("caret"),
                        _ctx.nsSelect.e("icon"),
                        _ctx.nsSelect.e("clear")
                      ]),
                      onClick: _ctx.handleClearClick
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
                    }, 8, ["class", "onClick"])) : createCommentVNode("v-if", true),
                    _ctx.$slots.suffixAfterIcon ? renderSlot(_ctx.$slots, "suffixAfterIcon", { key: 4 }) : createCommentVNode("v-if", true)
                  ], 2)
                ], 42, ["onClick", "onMousemove", "onMouseleave"])
              ];
            }),
            content: withCtx(() => [
              createVNode(_component_el_select_menu, { ref: "menuRef" }, {
                default: withCtx(() => [
                  _ctx.$slots.header ? (openBlock(), createElementBlock("div", {
                    key: 0,
                    class: normalizeClass(_ctx.nsSelect.be("dropdown", "header")),
                    onClick: withModifiers(() => {
                    }, ["stop"])
                  }, [
                    renderSlot(_ctx.$slots, "header")
                  ], 10, ["onClick"])) : createCommentVNode("v-if", true),
                  withDirectives(createVNode(_component_el_scrollbar, {
                    id: _ctx.contentId,
                    ref: "scrollbarRef",
                    tag: "ul",
                    "wrap-class": _ctx.nsSelect.be("dropdown", "wrap"),
                    "view-class": _ctx.nsSelect.be("dropdown", "list"),
                    class: normalizeClass([_ctx.nsSelect.is("empty", _ctx.filteredOptionsCount === 0)]),
                    role: "listbox",
                    "aria-label": _ctx.ariaLabel,
                    "aria-orientation": "vertical",
                    onScroll: _ctx.popupScroll
                  }, {
                    default: withCtx(() => [
                      _ctx.visibleOptions.length ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: normalizeClass([
                          _ctx.nsSelect.be("dropdown", "section-title"),
                          _ctx.nsSelect.is("selected-section", _ctx.hasVisibleSelectedOptions)
                        ])
                      }, toDisplayString(_ctx.selectionSectionLabel), 3)) : createCommentVNode("v-if", true),
                      _ctx.hasVisibleSelectedOptions && _ctx.hasVisibleUnselectedOptions ? (openBlock(), createElementBlock("div", {
                        key: 1,
                        class: normalizeClass([
                          _ctx.nsSelect.be("dropdown", "section-title"),
                          _ctx.nsSelect.is("unselected-section")
                        ])
                      }, " Unselected ", 2)) : createCommentVNode("v-if", true),
                      _ctx.states.selected.length && _ctx.haveAll ? (openBlock(), createElementBlock("div", {
                        key: 2,
                        class: "select-all-item"
                      }, toDisplayString(_ctx.haveAll), 1)) : createCommentVNode("v-if", true),
                      _ctx.addShowTip && _ctx.filterable ? (openBlock(), createElementBlock("div", {
                        key: 3,
                        class: "select-add-tip"
                      }, toDisplayString(_ctx.addShowTip), 1)) : createCommentVNode("v-if", true),
                      _ctx.showNewOption ? (openBlock(), createBlock(_component_el_option, {
                        key: 4,
                        value: _ctx.states.inputValue,
                        created: true
                      }, null, 8, ["value"])) : createCommentVNode("v-if", true),
                      createVNode(_component_el_options, null, {
                        default: withCtx(() => [
                          renderSlot(_ctx.$slots, "default", {}, () => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.options, (option, index) => {
                              var _a;
                              return openBlock(), createElementBlock(Fragment, { key: index }, [
                                ((_a = _ctx.getOptions(option)) == null ? void 0 : _a.length) ? (openBlock(), createBlock(_component_el_option_group, {
                                  key: 0,
                                  label: _ctx.getLabel(option),
                                  disabled: _ctx.getDisabled(option)
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.getOptions(option), (item) => {
                                      return openBlock(), createBlock(_component_el_option, mergeProps({
                                        key: _ctx.getValue(item)
                                      }, _ctx.getOptionProps(item)), null, 16);
                                    }), 128))
                                  ]),
                                  _: 2
                                }, 1032, ["label", "disabled"])) : (openBlock(), createBlock(_component_el_option, normalizeProps(mergeProps({ key: 1 }, _ctx.getOptionProps(option))), null, 16))
                              ], 64);
                            }), 128))
                          ])
                        ]),
                        _: 3
                      })
                    ]),
                    _: 3
                  }, 8, ["id", "wrap-class", "view-class", "class", "aria-label", "onScroll"]), [
                    [vShow, (_ctx.states.options.size > 0 || _ctx.addItem) && !_ctx.loading]
                  ]),
                  _ctx.$slots.loading && _ctx.loading ? (openBlock(), createElementBlock("div", {
                    key: 1,
                    class: normalizeClass(_ctx.nsSelect.be("dropdown", "loading"))
                  }, [
                    renderSlot(_ctx.$slots, "loading")
                  ], 2)) : _ctx.loading || _ctx.filteredOptionsCount === 0 ? (openBlock(), createElementBlock("div", {
                    key: 2,
                    class: normalizeClass([
                      _ctx.nsSelect.be("dropdown", "empty"),
                      _ctx.nsSelect.is("no-data", !_ctx.loading && !_ctx.$slots.empty && !_ctx.addItem)
                    ])
                  }, [
                    renderSlot(_ctx.$slots, "empty", {}, () => [
                      !_ctx.addItem ? (openBlock(), createElementBlock("span", { key: 0 }, toDisplayString(_ctx.emptyText), 1)) : (openBlock(), createElementBlock("div", {
                        key: 1,
                        class: "el-select-dropdown__item add-item",
                        onClick: _ctx.handleAddSelect
                      }, [
                        createVNode(_component_el_icon, { color: "#4f566" }, {
                          default: withCtx(() => [
                            (openBlock(), createElementBlock("svg", {
                              width: "12",
                              height: "12",
                              viewBox: "0 0 12 12",
                              xmlns: "http://www.w3.org/2000/svg"
                            }, [
                              createElementVNode("g", { "clip-path": "url(#clip0_743_39597)" }, [
                                createElementVNode("path", { d: "M12 5.25H6.75V0H5.25V5.25H0V6.75H5.25V12H6.75V6.75H12V5.25Z" })
                              ]),
                              createElementVNode("defs", null, [
                                createElementVNode("clipPath", { id: "clip0_743_39597" }, [
                                  createElementVNode("rect", {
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
                        createElementVNode("span", { class: "tip" }, toDisplayString(_ctx.states.inputValue), 1)
                      ], 8, ["onClick"]))
                    ])
                  ], 2)) : createCommentVNode("v-if", true),
                  _ctx.showSelectAll && _ctx.multiple && _ctx.visibleOptions.length ? (openBlock(), createElementBlock("div", {
                    key: 3,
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
                    key: 4,
                    class: normalizeClass(_ctx.nsSelect.be("dropdown", "footer")),
                    onClick: withModifiers(() => {
                    }, ["stop"])
                  }, [
                    renderSlot(_ctx.$slots, "footer")
                  ], 10, ["onClick"])) : createCommentVNode("v-if", true)
                ]),
                _: 3
              }, 512)
            ]),
            _: 3
          }, 8, ["visible", "placement", "teleported", "popper-class", "popper-style", "popper-options", "fallback-placements", "effect", "transition", "persistent", "append-to", "offset", "onBeforeShow", "onHide"]),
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
  ], 16, ["onMouseleave"])), [
    [_directive_click_outside, _ctx.handleSelectClickOutside, _ctx.popperRef]
  ]);
}
var Select = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "select.vue"]]);

export { Select as default };
//# sourceMappingURL=select2.mjs.map
