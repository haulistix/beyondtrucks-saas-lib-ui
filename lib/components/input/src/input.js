'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var vue = require('vue');
var index$4 = require('../../icon/index.js');
var tooltip = require('../../tooltip/src/tooltip2.js');
var floatLabel = require('../../tooltip/src/float-label.js');
var core = require('@vueuse/core');
var lodashUnified = require('lodash-unified');
var input = require('./input2.js');
var utils = require('./utils.js');
var pluginVue_exportHelper = require('../../../_virtual/plugin-vue_export-helper.js');
var index = require('../../../hooks/use-attrs/index.js');
var useFormItem = require('../../form/src/hooks/use-form-item.js');
var useFormCommonProps = require('../../form/src/hooks/use-form-common-props.js');
var index$2 = require('../../../hooks/use-focus-controller/index.js');
var icon = require('../../../utils/vue/icon.js');
var index$3 = require('../../../hooks/use-composition/index.js');
var event = require('../../../constants/event.js');
var index$5 = require('../../../hooks/use-cursor/index.js');
var index$1 = require('../../../hooks/use-namespace/index.js');
var types = require('../../../utils/types.js');
var shared = require('@vue/shared');
var error = require('../../../utils/error.js');

const COMPONENT_NAME = "ElInput";
const __default__ = vue.defineComponent({
  name: COMPONENT_NAME,
  inheritAttrs: false
});
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...__default__,
  props: input.inputProps,
  emits: input.inputEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const rawAttrs = vue.useAttrs();
    const attrs = index.useAttrs();
    const slots = vue.useSlots();
    const isTextarea = vue.computed(() => props.type === "textarea" || props.expand && (props.type === "text" || props.type === "input"));
    const hasUnit = vue.computed(() => props.unit !== void 0 && !isTextarea.value);
    const useInputLayout = vue.computed(() => !isTextarea.value || props.expand || !!(slots.prefix || slots.suffix || slots.prepend || slots.append || props.prefixIcon || props.suffixIcon || props.clearable || showInfoTipIcon.value));
    const containerKls = vue.computed(() => [
      isTextarea.value ? nsTextarea.b() : nsInput.b(),
      isTextarea.value && useInputLayout.value ? nsInput.b() : "",
      nsInput.is("affixed", isTextarea.value && useInputLayout.value),
      nsInput.m(inputSize.value),
      nsInput.is("disabled", inputDisabled.value),
      nsInput.is("exceed", inputExceed.value),
      nsInput.is("expanded", props.expand),
      {
        [nsInput.b("group")]: slots.prepend || slots.append,
        [nsInput.m("prefix")]: slots.prefix || props.prefixIcon,
        [nsInput.m("suffix")]: slots.suffix || props.suffixIcon || props.clearable || props.showPassword || hasUnit.value,
        [nsInput.m("unit")]: hasUnit.value,
        [nsInput.bm("suffix", "password-clear")]: showClear.value && showPwdVisible.value,
        [nsInput.b("hidden")]: props.type === "hidden",
        [nsInput.m(props.inputType)]: !!props.inputType,
        [nsInput.m("inputType")]: !!props.inputType,
        [nsInput.m("filled")]: !!props.inputType && !!nativeInputValue.value
      },
      rawAttrs.class
    ]);
    const wrapperKls = vue.computed(() => [
      nsInput.e("wrapper"),
      nsInput.is("focus", isFocused.value)
    ]);
    const { form: elForm, formItem: elFormItem } = useFormItem.useFormItem();
    const inputDisabled = useFormCommonProps.useFormDisabled();
    const { inputId } = useFormItem.useFormItemInputId(props, {
      formItemContext: elFormItem,
      inputDisabled
    });
    const inputSize = useFormCommonProps.useFormSize();
    const nsInput = index$1.useNamespace("input");
    const nsTextarea = index$1.useNamespace("textarea");
    const input = vue.shallowRef();
    const textarea = vue.shallowRef();
    const hovering = vue.ref(false);
    const passwordVisible = vue.ref(false);
    const countStyle = vue.ref();
    const textareaCalcStyle = vue.shallowRef(props.inputStyle);
    const _ref = vue.computed(() => input.value || textarea.value);
    const { wrapperRef, isFocused, handleFocus, handleBlur } = index$2.useFocusController(_ref, {
      disabled: inputDisabled,
      afterBlur() {
        var _a;
        if (props.validateEvent) {
          (_a = elFormItem == null ? void 0 : elFormItem.validate) == null ? void 0 : _a.call(elFormItem, "blur").catch((err) => error.debugWarn());
        }
      }
    });
    const needStatusIcon = vue.computed(() => {
      var _a;
      return (_a = elForm == null ? void 0 : elForm.statusIcon) != null ? _a : false;
    });
    const validateState = vue.computed(() => (elFormItem == null ? void 0 : elFormItem.validateState) || "");
    const validateMsg = vue.computed(() => (elFormItem == null ? void 0 : elFormItem.validateMessage) || "");
    const validateIcon = vue.computed(() => validateState.value && icon.ValidateComponentsMap[validateState.value]);
    const validateError = vue.computed(() => validateState.value === "error");
    const containerStyle = vue.computed(() => [
      rawAttrs.style
    ]);
    const textareaStyle = vue.computed(() => [
      props.inputStyle,
      textareaCalcStyle.value,
      { resize: props.resize }
    ]);
    const nativeInputValue = vue.computed(() => lodashUnified.isNil(props.modelValue) ? "" : String(props.modelValue));
    const showErrorTooltip = vue.computed(() => props.inputType === "error" && (types.isEmpty(nativeInputValue.value) || !types.isEmpty(props.infoTip)));
    const isTextOverflowing = vue.ref(false);
    const inputTooltipRef = vue.ref();
    const unitTooltipRef = vue.ref();
    const unitRef = vue.ref();
    const isUnitOverflowing = vue.ref(false);
    const isUnitHovering = vue.ref(false);
    const floatLabelRef = vue.ref();
    const hideInputTooltip = () => {
      var _a, _b;
      (_a = inputTooltipRef.value) == null ? void 0 : _a.onClose();
      (_b = inputTooltipRef.value) == null ? void 0 : _b.hide();
    };
    const handleContentMouseEnter = (event) => {
      var _a, _b, _c;
      isUnitHovering.value = false;
      (_a = unitTooltipRef.value) == null ? void 0 : _a.onClose();
      (_b = unitTooltipRef.value) == null ? void 0 : _b.hide();
      syncTextOverflow();
      if (inputTooltipSource.value === "overflow") {
        (_c = inputTooltipRef.value) == null ? void 0 : _c.onOpen(event);
      }
    };
    const syncUnitOverflow = () => {
      const target = unitRef.value;
      isUnitOverflowing.value = !!target && target.scrollWidth > target.clientWidth;
    };
    const handleUnitMouseEnter = () => {
      var _a;
      isUnitHovering.value = true;
      hideInputTooltip();
      (_a = floatLabelRef.value) == null ? void 0 : _a.hide();
      syncUnitOverflow();
    };
    const inputTooltipSource = vue.computed(() => {
      if (validateError.value && !types.isEmpty(validateMsg.value))
        return "error";
      if (showErrorTooltip.value)
        return "error";
      if (isTextOverflowing.value && !types.isEmpty(nativeInputValue.value)) {
        return "overflow";
      }
      return "none";
    });
    const inputTooltipContent = vue.computed(() => {
      if (inputTooltipSource.value === "error") {
        if (validateError.value && !types.isEmpty(validateMsg.value)) {
          return validateMsg.value;
        }
        return props.infoTip || "Required";
      }
      if (inputTooltipSource.value === "overflow") {
        return nativeInputValue.value;
      }
      return "";
    });
    const inputTooltipDisabled = vue.computed(() => isUnitHovering.value || inputTooltipSource.value === "none");
    const inputTooltipPopperClass = vue.computed(() => [
      nsInput.e("tooltip"),
      inputTooltipSource.value === "overflow" ? "text-overflow-tooltip" : ""
    ].filter(Boolean).join(" "));
    const inputTooltipTrigger = vue.computed(() => inputTooltipSource.value === "error" ? "click" : "hover");
    const showClear = vue.computed(() => props.clearable && !inputDisabled.value && !props.readonly && !!nativeInputValue.value && (isFocused.value || hovering.value));
    const showPwdVisible = vue.computed(() => props.showPassword && !inputDisabled.value && !!nativeInputValue.value);
    const showInfoTipIcon = vue.computed(() => props.inputType === "info" && !!props.infoTip);
    const infoTipTooltipDisabled = vue.computed(() => inputTooltipSource.value !== "none");
    const isWordLimitVisible = vue.computed(() => props.showWordLimit && !!props.maxlength && (props.type === "text" || isTextarea.value) && !inputDisabled.value && !props.readonly && !props.showPassword);
    const textLength = vue.computed(() => nativeInputValue.value.length);
    const inputExceed = vue.computed(() => !!isWordLimitVisible.value && textLength.value > Number(props.maxlength));
    const suffixVisible = vue.computed(() => hasUnit.value || !!slots.suffix || !!props.suffixIcon || showInfoTipIcon.value || showClear.value || props.showPassword || isWordLimitVisible.value || !!validateState.value && needStatusIcon.value);
    const hasModelModifiers = vue.computed(() => !!Object.keys(props.modelModifiers).length);
    const [recordCursor, setCursor] = index$5.useCursor(input);
    let textareaWidth = 0;
    core.useResizeObserver(textarea, (entries) => {
      onceInitSizeTextarea();
      const entry = entries[0];
      const { width } = entry.contentRect;
      if (width !== textareaWidth) {
        textareaWidth = width;
        if (useInputLayout.value && (props.expand || props.autosize)) {
          vue.nextTick(resizeTextarea);
        }
      }
      if (!isWordLimitVisible.value || props.resize !== "both")
        return;
      countStyle.value = {
        right: `calc(100% - ${width + 15 + 6}px)`
      };
    });
    core.useResizeObserver(wrapperRef, () => {
      vue.nextTick(syncTextOverflow);
    });
    core.useResizeObserver(unitRef, syncUnitOverflow);
    const syncTextOverflow = () => {
      const target = _ref.value;
      if (!target || types.isEmpty(nativeInputValue.value)) {
        isTextOverflowing.value = false;
        return;
      }
      if (isTextarea.value) {
        isTextOverflowing.value = target.scrollHeight > target.clientHeight || target.scrollWidth > target.clientWidth;
        return;
      }
      if (props.type === "password" || props.type === "hidden") {
        isTextOverflowing.value = false;
        return;
      }
      isTextOverflowing.value = target.scrollWidth > target.clientWidth;
    };
    const handleTextareaFocus = () => {
      var _a;
      (_a = textarea.value) == null ? void 0 : _a.focus();
    };
    const resizeTextarea = () => {
      const autosize = props.expand || props.autosize;
      if (!core.isClient || !isTextarea.value || !textarea.value)
        return;
      if (autosize) {
        const minRows = shared.isObject(autosize) ? autosize.minRows : void 0;
        const maxRows = shared.isObject(autosize) ? autosize.maxRows : void 0;
        const textareaStyle2 = utils.calcTextareaHeight(textarea.value, minRows, maxRows);
        textareaCalcStyle.value = {
          overflowY: "hidden",
          ...textareaStyle2
        };
        vue.nextTick(() => {
          if (!textarea.value)
            return;
          textarea.value.offsetHeight;
          textareaCalcStyle.value = textareaStyle2;
        });
      } else {
        textareaCalcStyle.value = {
          minHeight: utils.calcTextareaHeight(textarea.value).minHeight
        };
      }
    };
    const createOnceInitResize = (resizeTextarea2) => {
      let isInit = false;
      return () => {
        var _a;
        if (isInit || !props.autosize)
          return;
        const isElHidden = ((_a = textarea.value) == null ? void 0 : _a.offsetParent) === null;
        if (!isElHidden) {
          setTimeout(resizeTextarea2);
          isInit = true;
        }
      };
    };
    const onceInitSizeTextarea = createOnceInitResize(resizeTextarea);
    const setNativeInputValue = () => {
      const input2 = _ref.value;
      const formatterValue = props.formatter ? props.formatter(nativeInputValue.value) : nativeInputValue.value;
      if (!input2 || input2.value === formatterValue)
        return;
      input2.value = formatterValue;
    };
    const formatValue = (value) => {
      const { trim, number } = props.modelModifiers;
      if (trim) {
        value = value.trim();
      }
      if (number) {
        value = `${utils.looseToNumber(value)}`;
      }
      if (props.formatter && props.parser) {
        value = props.parser(value);
      }
      return value;
    };
    const handleInput = async (event$1) => {
      if (isComposing.value)
        return;
      const { lazy } = props.modelModifiers;
      let { value } = event$1.target;
      if (lazy) {
        emit(event.INPUT_EVENT, value);
        return;
      }
      value = formatValue(value);
      if (String(value) === nativeInputValue.value) {
        if (props.formatter) {
          setNativeInputValue();
        }
        return;
      }
      recordCursor();
      emit(event.UPDATE_MODEL_EVENT, value);
      emit(event.INPUT_EVENT, value);
      await vue.nextTick();
      if (props.formatter && props.parser || !hasModelModifiers.value) {
        setNativeInputValue();
      }
      setCursor();
    };
    const handleChange = async (event$1) => {
      let { value } = event$1.target;
      value = formatValue(value);
      if (props.modelModifiers.lazy) {
        emit(event.UPDATE_MODEL_EVENT, value);
      } else if (String(value) !== nativeInputValue.value) {
        emit(event.UPDATE_MODEL_EVENT, value);
      }
      emit(event.CHANGE_EVENT, value);
      await vue.nextTick();
      setNativeInputValue();
    };
    const {
      isComposing,
      handleCompositionStart,
      handleCompositionUpdate,
      handleCompositionEnd
    } = index$3.useComposition({ emit, afterComposition: handleInput });
    const handlePasswordVisible = () => {
      passwordVisible.value = !passwordVisible.value;
    };
    const focus = () => {
      var _a;
      return (_a = _ref.value) == null ? void 0 : _a.focus();
    };
    const blur = () => {
      var _a;
      return (_a = _ref.value) == null ? void 0 : _a.blur();
    };
    const handleMouseLeave = (evt) => {
      hovering.value = false;
      emit("mouseleave", evt);
    };
    const handleMouseEnter = (evt) => {
      hovering.value = true;
      vue.nextTick(syncTextOverflow);
      emit("mouseenter", evt);
    };
    const handleKeydown = (evt) => {
      emit("keydown", evt);
    };
    const select = () => {
      var _a;
      (_a = _ref.value) == null ? void 0 : _a.select();
    };
    const clear = () => {
      emit(event.UPDATE_MODEL_EVENT, "");
      emit(event.CHANGE_EVENT, "");
      emit("clear");
      emit(event.INPUT_EVENT, "");
    };
    vue.watch(() => props.modelValue, () => {
      var _a;
      vue.nextTick(() => resizeTextarea());
      vue.nextTick(syncTextOverflow);
      if (props.validateEvent) {
        (_a = elFormItem == null ? void 0 : elFormItem.validate) == null ? void 0 : _a.call(elFormItem, "change").catch((err) => error.debugWarn());
      }
    });
    vue.watch(nativeInputValue, (newValue) => {
      if (!_ref.value) {
        return;
      }
      const { trim, number } = props.modelModifiers;
      const elValue = _ref.value.value;
      const displayValue = (number || props.type === "number") && !/^0\d/.test(elValue) ? `${utils.looseToNumber(elValue)}` : elValue;
      if (displayValue === newValue) {
        return;
      }
      if (document.activeElement === _ref.value && _ref.value.type !== "range") {
        if (trim && displayValue.trim() === newValue) {
          return;
        }
      }
      setNativeInputValue();
    });
    vue.watch([() => props.type, () => props.expand, useInputLayout], async () => {
      const previousInput = _ref.value;
      const restoreFocus = core.isClient && document.activeElement === previousInput;
      const selectionStart = previousInput == null ? void 0 : previousInput.selectionStart;
      const selectionEnd = previousInput == null ? void 0 : previousInput.selectionEnd;
      const selectionDirection = previousInput == null ? void 0 : previousInput.selectionDirection;
      await vue.nextTick();
      setNativeInputValue();
      resizeTextarea();
      syncTextOverflow();
      if (restoreFocus && _ref.value && _ref.value !== previousInput) {
        _ref.value.focus({ preventScroll: true });
        if (_ref.value.selectionStart != null && selectionStart != null && selectionEnd != null) {
          _ref.value.setSelectionRange(selectionStart, selectionEnd, selectionDirection != null ? selectionDirection : void 0);
        }
      }
    });
    vue.onMounted(() => {
      if (!props.formatter && props.parser) ;
      setNativeInputValue();
      vue.nextTick(resizeTextarea);
      vue.nextTick(syncTextOverflow);
    });
    expose({
      input,
      textarea,
      ref: _ref,
      textareaStyle,
      autosize: vue.toRef(props, "autosize"),
      isComposing,
      focus,
      blur,
      select,
      clear,
      resizeTextarea
    });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createElementBlock("div", {
        class: vue.normalizeClass([
          vue.unref(containerKls),
          {
            [vue.unref(nsInput).bm("group", "append")]: _ctx.$slots.append,
            [vue.unref(nsInput).bm("group", "prepend")]: _ctx.$slots.prepend
          }
        ]),
        style: vue.normalizeStyle(vue.unref(containerStyle)),
        onMouseenter: handleMouseEnter,
        onMouseleave: handleMouseLeave
      }, [
        vue.createCommentVNode(" input "),
        vue.unref(useInputLayout) ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
          vue.createCommentVNode(" prepend slot "),
          _ctx.$slots.prepend ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 0,
            class: vue.normalizeClass(vue.unref(nsInput).be("group", "prepend"))
          }, [
            vue.renderSlot(_ctx.$slots, "prepend")
          ], 2)) : vue.createCommentVNode("v-if", true),
          vue.createVNode(tooltip["default"], {
            ref_key: "inputTooltipRef",
            ref: inputTooltipRef,
            content: vue.unref(inputTooltipContent),
            "popper-class": vue.unref(inputTooltipPopperClass),
            placement: "top-start",
            disabled: vue.unref(inputTooltipDisabled),
            offset: 12,
            trigger: vue.unref(inputTooltipTrigger),
            "trigger-keys": [],
            "show-after": 0,
            "hide-after": 0,
            enterable: false,
            transition: "none",
            onBeforeShow: ($event) => {
              var _a;
              return (_a = floatLabelRef.value) == null ? void 0 : _a.hide();
            }
          }, {
            default: vue.withCtx(() => {
              var _a;
              return [
                vue.createElementVNode("div", {
                  ref_key: "wrapperRef",
                  ref: wrapperRef,
                  class: vue.normalizeClass(vue.unref(wrapperKls))
                }, [
                  vue.createCommentVNode(" prefix slot "),
                  _ctx.$slots.prefix || _ctx.prefixIcon || vue.unref(isTextarea) && _ctx.$slots.textareaPrefix ? (vue.openBlock(), vue.createElementBlock("span", {
                    key: 0,
                    class: vue.normalizeClass(vue.unref(nsInput).e("prefix"))
                  }, [
                    vue.createElementVNode("span", {
                      class: vue.normalizeClass(vue.unref(nsInput).e("prefix-inner"))
                    }, [
                      vue.unref(isTextarea) && _ctx.$slots.textareaPrefix ? vue.renderSlot(_ctx.$slots, "textareaPrefix", { key: 0 }) : vue.renderSlot(_ctx.$slots, "prefix", { key: 1 }),
                      _ctx.prefixIcon ? (vue.openBlock(), vue.createBlock(vue.unref(index$4.ElIcon), {
                        key: 2,
                        class: vue.normalizeClass(vue.unref(nsInput).e("icon")),
                        size: "12px"
                      }, {
                        default: vue.withCtx(() => [
                          (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(_ctx.prefixIcon)))
                        ]),
                        _: 1
                      }, 8, ["class"])) : vue.createCommentVNode("v-if", true)
                    ], 2)
                  ], 2)) : vue.createCommentVNode("v-if", true),
                  !vue.unref(isTextarea) ? (vue.openBlock(), vue.createElementBlock("input", vue.mergeProps({
                    key: 1,
                    id: vue.unref(inputId),
                    ref_key: "input",
                    ref: input,
                    required: "",
                    class: vue.unref(nsInput).e("inner")
                  }, vue.unref(attrs), {
                    name: _ctx.name,
                    minlength: _ctx.minlength,
                    maxlength: _ctx.maxlength,
                    type: _ctx.showPassword ? passwordVisible.value ? "text" : "password" : _ctx.type,
                    disabled: vue.unref(inputDisabled),
                    readonly: _ctx.readonly,
                    autocomplete: _ctx.autocomplete,
                    tabindex: _ctx.tabindex,
                    "aria-label": _ctx.ariaLabel,
                    placeholder: !_ctx.floatLabel ? _ctx.placeholder : "",
                    style: _ctx.inputStyle,
                    form: _ctx.form,
                    autofocus: _ctx.autofocus,
                    role: _ctx.containerRole,
                    inputmode: _ctx.inputmode,
                    onCompositionstart: vue.unref(handleCompositionStart),
                    onCompositionupdate: vue.unref(handleCompositionUpdate),
                    onCompositionend: vue.unref(handleCompositionEnd),
                    onInput: handleInput,
                    onChange: handleChange,
                    onKeydown: handleKeydown,
                    onMouseenter: handleContentMouseEnter
                  }), null, 16, ["id", "name", "minlength", "maxlength", "type", "disabled", "readonly", "autocomplete", "tabindex", "aria-label", "placeholder", "form", "autofocus", "role", "inputmode", "onCompositionstart", "onCompositionupdate", "onCompositionend"])) : (vue.openBlock(), vue.createElementBlock("textarea", vue.mergeProps({
                    key: 2,
                    id: vue.unref(inputId),
                    ref_key: "textarea",
                    ref: textarea,
                    class: vue.unref(nsTextarea).e("inner")
                  }, vue.unref(attrs), {
                    name: _ctx.name,
                    minlength: _ctx.minlength,
                    maxlength: _ctx.maxlength,
                    tabindex: _ctx.tabindex,
                    disabled: vue.unref(inputDisabled),
                    readonly: _ctx.readonly,
                    autocomplete: _ctx.autocomplete,
                    style: vue.unref(textareaStyle),
                    "aria-label": _ctx.ariaLabel,
                    placeholder: !_ctx.floatLabel ? _ctx.placeholder : "",
                    form: _ctx.form,
                    autofocus: _ctx.autofocus,
                    rows: _ctx.expand ? 1 : _ctx.rows,
                    role: _ctx.containerRole,
                    inputmode: _ctx.inputmode,
                    onCompositionstart: vue.unref(handleCompositionStart),
                    onCompositionupdate: vue.unref(handleCompositionUpdate),
                    onCompositionend: vue.unref(handleCompositionEnd),
                    onInput: handleInput,
                    onChange: handleChange,
                    onKeydown: handleKeydown,
                    onMouseenter: handleContentMouseEnter
                  }), null, 16, ["id", "name", "minlength", "maxlength", "tabindex", "disabled", "readonly", "autocomplete", "aria-label", "placeholder", "form", "autofocus", "rows", "role", "inputmode", "onCompositionstart", "onCompositionupdate", "onCompositionend"])),
                  _ctx.floatLabel && _ctx.placeholder ? (vue.openBlock(), vue.createBlock(floatLabel["default"], {
                    key: 3,
                    ref_key: "floatLabelRef",
                    ref: floatLabelRef,
                    class: vue.normalizeClass(["float-label", {
                      "prefix-label": _ctx.$slots.prefix || _ctx.prefixIcon,
                      "has-value": !vue.unref(types.isEmpty)(_ctx.modelValue)
                    }]),
                    text: _ctx.placeholder,
                    immediate: "",
                    onBeforeShow: hideInputTooltip
                  }, vue.createSlots({
                    _: 2
                  }, [
                    _ctx.$slots.labelIcon ? {
                      name: "labelIcon",
                      fn: vue.withCtx(() => [
                        vue.renderSlot(_ctx.$slots, "labelIcon")
                      ])
                    } : void 0
                  ]), 1032, ["text", "class"])) : vue.createCommentVNode("v-if", true),
                  vue.createCommentVNode(" suffix slot "),
                  vue.unref(suffixVisible) || vue.unref(isTextarea) && _ctx.$slots.textareaSuffix ? (vue.openBlock(), vue.createElementBlock("span", {
                    key: 4,
                    class: vue.normalizeClass(vue.unref(nsInput).e("suffix"))
                  }, [
                    vue.createElementVNode("span", {
                      class: vue.normalizeClass(vue.unref(nsInput).e("suffix-inner"))
                    }, [
                      vue.unref(showInfoTipIcon) ? (vue.openBlock(), vue.createBlock(tooltip["default"], {
                        key: 0,
                        placement: "top",
                        content: _ctx.infoTip,
                        "popper-class": vue.unref(nsInput).e("tooltip"),
                        offset: 12,
                        disabled: vue.unref(infoTipTooltipDisabled),
                        "show-after": 0,
                        "hide-after": 0,
                        enterable: false,
                        transition: "none"
                      }, {
                        default: vue.withCtx(() => [
                          vue.createVNode(vue.unref(index$4.ElIcon), {
                            class: vue.normalizeClass(vue.unref(nsInput).e("icon")),
                            size: "12px",
                            color: "#2A3F4D"
                          }, {
                            default: vue.withCtx(() => [
                              (vue.openBlock(), vue.createElementBlock("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "12",
                                height: "12",
                                viewBox: "0 0 12 12"
                              }, [
                                vue.createElementVNode("g", { "clip-path": "url(#clip0_2517_514)" }, [
                                  vue.createElementVNode("path", { d: "M7.16666 9.34083H5.66667V6.27234H4.98467V4.77234H5.93917C6.26464 4.7726 6.5767 4.90201 6.80684 5.13216C7.03699 5.3623 7.1664 5.67436 7.16666 5.99984V9.34083Z" }),
                                  vue.createElementVNode("path", { d: "M6 12C4.81331 12 3.65328 11.6481 2.66658 10.9888C1.67989 10.3295 0.910851 9.39246 0.456725 8.2961C0.0025996 7.19975 -0.11622 5.99335 0.115291 4.82946C0.346802 3.66557 0.918247 2.59648 1.75736 1.75736C2.59648 0.918247 3.66557 0.346802 4.82946 0.115291C5.99335 -0.11622 7.19975 0.00259968 8.2961 0.456725C9.39246 0.910851 10.3295 1.67989 10.9888 2.66658C11.6481 3.65328 12 4.81331 12 6C11.9983 7.59077 11.3656 9.1159 10.2407 10.2407C9.1159 11.3656 7.59077 11.9983 6 12ZM6 1.5C5.10999 1.5 4.23996 1.76392 3.49994 2.25839C2.75991 2.75286 2.18314 3.45566 1.84254 4.27793C1.50195 5.10019 1.41283 6.00499 1.58647 6.87791C1.7601 7.75082 2.18869 8.55264 2.81802 9.18198C3.44736 9.81132 4.24918 10.2399 5.1221 10.4135C5.99501 10.5872 6.89981 10.4981 7.72208 10.1575C8.54434 9.81686 9.24715 9.24009 9.74161 8.50007C10.2361 7.76005 10.5 6.89002 10.5 6C10.4985 4.80697 10.024 3.66323 9.18037 2.81963C8.33678 1.97603 7.19303 1.50146 6 1.5Z" }),
                                  vue.createElementVNode("path", { d: "M6.142 4.23321C6.61586 4.23321 7 3.84907 7 3.37521C7 2.90135 6.61586 2.51721 6.142 2.51721C5.66814 2.51721 5.284 2.90135 5.284 3.37521C5.284 3.84907 5.66814 4.23321 6.142 4.23321Z" })
                                ]),
                                vue.createElementVNode("defs", null, [
                                  vue.createElementVNode("clipPath", { id: "clip0_2517_514" }, [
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
                          }, 8, ["class"])
                        ]),
                        _: 1
                      }, 8, ["content", "popper-class", "disabled"])) : vue.createCommentVNode("v-if", true),
                      vue.unref(showClear) ? (vue.openBlock(), vue.createBlock(vue.unref(index$4.ElIcon), {
                        key: 1,
                        class: vue.normalizeClass([vue.unref(nsInput).e("icon"), vue.unref(nsInput).e("clear")]),
                        onMousedown: vue.withModifiers(vue.unref(shared.NOOP), ["prevent"]),
                        onClick: clear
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
                      }, 8, ["class", "onMousedown"])) : vue.createCommentVNode("v-if", true),
                      vue.unref(hasUnit) ? (vue.openBlock(), vue.createBlock(tooltip["default"], {
                        key: 2,
                        ref_key: "unitTooltipRef",
                        ref: unitTooltipRef,
                        content: _ctx.unit,
                        disabled: !isUnitOverflowing.value,
                        "popper-class": `${vue.unref(nsInput).e("tooltip")} text-overflow-tooltip`,
                        placement: "top-end",
                        offset: 12,
                        "show-after": 0,
                        "hide-after": 0,
                        enterable: false,
                        transition: "none",
                        onBeforeShow: hideInputTooltip
                      }, {
                        default: vue.withCtx(() => [
                          vue.createElementVNode("span", {
                            ref_key: "unitRef",
                            ref: unitRef,
                            class: vue.normalizeClass(vue.unref(nsInput).e("unit")),
                            onMouseenter: handleUnitMouseEnter,
                            onMouseleave: ($event) => isUnitHovering.value = false,
                            onClick: vue.withModifiers(() => {
                            }, ["stop"])
                          }, vue.toDisplayString(_ctx.unit), 43, ["onMouseleave", "onClick"])
                        ]),
                        _: 1
                      }, 8, ["content", "disabled", "popper-class"])) : vue.createCommentVNode("v-if", true),
                      (!vue.unref(showClear) || !vue.unref(showPwdVisible) || !vue.unref(isWordLimitVisible)) && ((_a = _ctx.alwaysShowSuffix) != null ? _a : !vue.unref(validateState)) ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 3 }, [
                        vue.unref(isTextarea) && _ctx.$slots.textareaSuffix ? vue.renderSlot(_ctx.$slots, "textareaSuffix", { key: 0 }) : _ctx.isHoverSuffix && hovering.value || !_ctx.isHoverSuffix ? vue.renderSlot(_ctx.$slots, "suffix", { key: 1 }) : vue.createCommentVNode("v-if", true),
                        _ctx.suffixIcon ? (vue.openBlock(), vue.createBlock(vue.unref(index$4.ElIcon), {
                          key: 2,
                          class: vue.normalizeClass(vue.unref(nsInput).e("icon"))
                        }, {
                          default: vue.withCtx(() => [
                            (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(_ctx.suffixIcon)))
                          ]),
                          _: 1
                        }, 8, ["class"])) : vue.createCommentVNode("v-if", true)
                      ], 64)) : vue.createCommentVNode("v-if", true),
                      vue.unref(showPwdVisible) ? (vue.openBlock(), vue.createBlock(vue.unref(index$4.ElIcon), {
                        key: 4,
                        class: vue.normalizeClass([vue.unref(nsInput).e("icon"), vue.unref(nsInput).e("password")]),
                        onClick: handlePasswordVisible,
                        onMousedown: vue.withModifiers(vue.unref(shared.NOOP), ["prevent"]),
                        onMouseup: vue.withModifiers(vue.unref(shared.NOOP), ["prevent"])
                      }, {
                        default: vue.withCtx(() => [
                          passwordVisible.value ? (vue.openBlock(), vue.createElementBlock("svg", {
                            key: 0,
                            xmlns: "http://www.w3.org/2000/svg",
                            "xmlns:xlink": "http://www.w3.org/1999/xlink",
                            width: "24",
                            height: "24",
                            fill: "#1a1f36",
                            viewBox: "0 0 24 24"
                          }, [
                            vue.createElementVNode("path", {
                              id: "ujy5xle6ka",
                              d: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                            })
                          ])) : (vue.openBlock(), vue.createElementBlock("svg", {
                            key: 1,
                            width: "18",
                            fill: "#1a1f36",
                            height: "18",
                            viewBox: "0 0 18 18",
                            xmlns: "http://www.w3.org/2000/svg",
                            "xmlns:xlink": "http://www.w3.org/1999/xlink"
                          }, [
                            vue.createElementVNode("path", {
                              id: "a",
                              d: "M9 5.25c2.07 0 3.75 1.68 3.75 3.75 0 .488-.098.945-.27 1.373l2.19 2.19A8.863 8.863 0 0 0 17.242 9c-1.297-3.293-4.5-5.625-8.25-5.625-1.05 0-2.055.188-2.985.525l1.62 1.62A3.64 3.64 0 0 1 9 5.25zM1.5 3.203l1.71 1.71.345.345A8.853 8.853 0 0 0 .75 9c1.297 3.293 4.5 5.625 8.25 5.625a8.832 8.832 0 0 0 3.285-.63l.315.315 2.197 2.19.953-.953L2.453 2.25l-.953.953zM5.647 7.35 6.81 8.512c-.037.158-.06.323-.06.488A2.247 2.247 0 0 0 9 11.25c.165 0 .33-.023.488-.06l1.162 1.162A3.717 3.717 0 0 1 9 12.75c-2.07 0-3.75-1.68-3.75-3.75 0-.592.15-1.147.397-1.65zm3.233-.585 2.362 2.362.015-.12a2.247 2.247 0 0 0-2.25-2.25l-.127.008z"
                            })
                          ]))
                        ]),
                        _: 1
                      }, 8, ["class", "onMousedown", "onMouseup"])) : vue.createCommentVNode("v-if", true),
                      vue.unref(isWordLimitVisible) ? (vue.openBlock(), vue.createElementBlock("span", {
                        key: 5,
                        class: vue.normalizeClass([
                          vue.unref(nsInput).e("count"),
                          vue.unref(nsInput).is("outside", _ctx.wordLimitPosition === "outside")
                        ])
                      }, [
                        vue.createElementVNode("span", {
                          class: vue.normalizeClass(vue.unref(nsInput).e("count-inner"))
                        }, vue.toDisplayString(vue.unref(textLength)) + " / " + vue.toDisplayString(_ctx.maxlength), 3)
                      ], 2)) : vue.createCommentVNode("v-if", true),
                      vue.unref(validateState) && vue.unref(validateIcon) && vue.unref(needStatusIcon) ? (vue.openBlock(), vue.createBlock(vue.unref(index$4.ElIcon), {
                        key: 6,
                        class: vue.normalizeClass([
                          vue.unref(nsInput).e("icon"),
                          vue.unref(nsInput).e("validateIcon"),
                          vue.unref(nsInput).is("loading", vue.unref(validateState) === "validating")
                        ]),
                        innerHTML: vue.unref(validateIcon)
                      }, null, 8, ["class", "innerHTML"])) : vue.createCommentVNode("v-if", true)
                    ], 2)
                  ], 2)) : vue.createCommentVNode("v-if", true)
                ], 2)
              ];
            }),
            _: 3
          }, 8, ["content", "popper-class", "disabled", "trigger", "onBeforeShow"]),
          vue.createCommentVNode(" append slot "),
          _ctx.$slots.append ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 1,
            class: vue.normalizeClass(vue.unref(nsInput).be("group", "append"))
          }, [
            vue.renderSlot(_ctx.$slots, "append")
          ], 2)) : vue.createCommentVNode("v-if", true)
        ], 64)) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
          vue.createCommentVNode(" textarea "),
          vue.createVNode(tooltip["default"], {
            ref_key: "inputTooltipRef",
            ref: inputTooltipRef,
            content: vue.unref(inputTooltipContent),
            "popper-class": vue.unref(inputTooltipPopperClass),
            placement: "top-start",
            disabled: vue.unref(inputTooltipDisabled),
            offset: 12,
            trigger: vue.unref(inputTooltipTrigger),
            "trigger-keys": [],
            "show-after": 0,
            "hide-after": 0,
            enterable: false,
            transition: "none",
            onBeforeShow: ($event) => {
              var _a;
              return (_a = floatLabelRef.value) == null ? void 0 : _a.hide();
            }
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("textarea", vue.mergeProps({
                id: vue.unref(inputId),
                ref_key: "textarea",
                ref: textarea,
                class: [vue.unref(nsTextarea).e("inner"), vue.unref(nsInput).is("focus", vue.unref(isFocused))]
              }, vue.unref(attrs), {
                minlength: _ctx.minlength,
                maxlength: _ctx.maxlength,
                tabindex: _ctx.tabindex,
                disabled: vue.unref(inputDisabled),
                readonly: _ctx.readonly,
                autocomplete: _ctx.autocomplete,
                style: vue.unref(textareaStyle),
                "aria-label": _ctx.ariaLabel,
                placeholder: !_ctx.floatLabel ? _ctx.placeholder : "",
                form: _ctx.form,
                autofocus: _ctx.autofocus,
                rows: _ctx.rows,
                role: _ctx.containerRole,
                onCompositionstart: vue.unref(handleCompositionStart),
                onCompositionupdate: vue.unref(handleCompositionUpdate),
                onCompositionend: vue.unref(handleCompositionEnd),
                onInput: handleInput,
                onFocus: vue.unref(handleFocus),
                onBlur: vue.unref(handleBlur),
                onChange: handleChange,
                onKeydown: handleKeydown,
                onMouseenter: handleContentMouseEnter
              }), null, 16, ["id", "minlength", "maxlength", "tabindex", "disabled", "readonly", "autocomplete", "aria-label", "placeholder", "form", "autofocus", "rows", "role", "onCompositionstart", "onCompositionupdate", "onCompositionend", "onFocus", "onBlur"])
            ]),
            _: 1
          }, 8, ["content", "popper-class", "disabled", "trigger", "onBeforeShow"]),
          _ctx.$slots.textareaPrefix ? (vue.openBlock(), vue.createElementBlock("span", {
            key: 0,
            class: "textarea-prefix"
          }, [
            vue.renderSlot(_ctx.$slots, "textareaPrefix")
          ])) : vue.createCommentVNode("v-if", true),
          _ctx.$slots.textareaSuffix ? (vue.openBlock(), vue.createElementBlock("span", {
            key: 1,
            class: "textarea-suffix"
          }, [
            vue.renderSlot(_ctx.$slots, "textareaSuffix")
          ])) : vue.createCommentVNode("v-if", true),
          _ctx.floatLabel && _ctx.placeholder ? (vue.openBlock(), vue.createBlock(floatLabel["default"], {
            key: 2,
            ref_key: "floatLabelRef",
            ref: floatLabelRef,
            class: vue.normalizeClass(["float-label", { "has-value": !vue.unref(types.isEmpty)(_ctx.modelValue) }]),
            text: _ctx.placeholder,
            immediate: "",
            onBeforeShow: hideInputTooltip,
            onClick: handleTextareaFocus
          }, vue.createSlots({
            _: 2
          }, [
            _ctx.$slots.labelIcon ? {
              name: "labelIcon",
              fn: vue.withCtx(() => [
                vue.renderSlot(_ctx.$slots, "labelIcon")
              ])
            } : void 0
          ]), 1032, ["text", "class"])) : vue.createCommentVNode("v-if", true),
          vue.unref(isWordLimitVisible) ? (vue.openBlock(), vue.createElementBlock("span", {
            key: 3,
            style: vue.normalizeStyle(countStyle.value),
            class: vue.normalizeClass([
              vue.unref(nsInput).e("count"),
              vue.unref(nsInput).is("outside", _ctx.wordLimitPosition === "outside")
            ])
          }, vue.toDisplayString(vue.unref(textLength)) + " / " + vue.toDisplayString(_ctx.maxlength), 7)) : vue.createCommentVNode("v-if", true)
        ], 64))
      ], 38);
    };
  }
});
var Input = /* @__PURE__ */ pluginVue_exportHelper["default"](_sfc_main, [["__file", "input.vue"]]);

exports["default"] = Input;
//# sourceMappingURL=input.js.map
