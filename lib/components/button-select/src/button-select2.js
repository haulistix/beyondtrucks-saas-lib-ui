'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var vue = require('vue');
var lodashUnified = require('lodash-unified');
var index$1 = require('../../select/index.js');
var index$2 = require('../../icon/index.js');
var buttonSelect = require('./button-select.js');
var pluginVue_exportHelper = require('../../../_virtual/plugin-vue_export-helper.js');
var index = require('../../../hooks/use-namespace/index.js');
var useFormCommonProps = require('../../form/src/hooks/use-form-common-props.js');

const __default__ = vue.defineComponent({ name: "ElButtonSelect", inheritAttrs: false });
const _sfc_main = /* @__PURE__ */ vue.defineComponent({
  ...__default__,
  props: buttonSelect.buttonSelectProps,
  emits: buttonSelect.buttonSelectEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const ns = index.useNamespace("button-select");
    const selectRef = vue.ref();
    const visible = vue.ref(false);
    const disabled = useFormCommonProps.useFormDisabled();
    const selectProps = vue.computed(() => lodashUnified.omit(props, ["prefix"]));
    const handleVisibleChange = (value) => {
      visible.value = value;
      emit("visible-change", value);
    };
    const focus = () => {
      var _a;
      return (_a = selectRef.value) == null ? void 0 : _a.focus();
    };
    const blur = () => {
      var _a;
      return (_a = selectRef.value) == null ? void 0 : _a.blur();
    };
    const toggleMenu = () => {
      var _a;
      return (_a = selectRef.value) == null ? void 0 : _a.toggleMenu();
    };
    expose({ selectRef, focus, blur, toggleMenu });
    return (_ctx, _cache) => {
      return vue.openBlock(), vue.createBlock(vue.unref(index$1.ElSelect), vue.mergeProps({
        ref_key: "selectRef",
        ref: selectRef
      }, { ...vue.unref(selectProps), ..._ctx.$attrs }, {
        class: vue.unref(ns).b(),
        multiple: false,
        filterable: false,
        "float-label": false,
        clearable: false,
        "onUpdate:modelValue": ($event) => emit("update:modelValue", $event),
        onChange: ($event) => emit("change", $event),
        onOptionSelect: (option, value) => emit("option-select", option, value),
        onVisibleChange: handleVisibleChange,
        onFocus: ($event) => emit("focus", $event),
        onBlur: ($event) => emit("blur", $event),
        onPopupScroll: ($event) => emit("popup-scroll", $event)
      }), vue.createSlots({
        label: vue.withCtx((scope) => [
          vue.createElementVNode("span", {
            class: vue.normalizeClass(vue.unref(ns).e("content"))
          }, [
            vue.renderSlot(_ctx.$slots, "default", {
              label: scope.label,
              value: scope.value,
              option: scope.item,
              visible: visible.value,
              disabled: vue.unref(disabled)
            }, () => [
              _ctx.prefix || _ctx.$slots.prefix ? (vue.openBlock(), vue.createElementBlock("span", {
                key: 0,
                class: vue.normalizeClass(vue.unref(ns).e("prefix"))
              }, [
                vue.renderSlot(_ctx.$slots, "prefix", {}, () => [
                  vue.createTextVNode(vue.toDisplayString(_ctx.prefix), 1)
                ])
              ], 2)) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("span", {
                class: vue.normalizeClass(vue.unref(ns).e("label"))
              }, vue.toDisplayString(scope.label), 3)
            ])
          ], 2)
        ]),
        info: vue.withCtx(() => [
          vue.createVNode(vue.unref(index$2.ElIcon), {
            class: vue.normalizeClass([vue.unref(ns).e("arrow"), vue.unref(ns).is("expanded", visible.value)]),
            size: 12,
            color: "#2a3f4d"
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(), vue.createElementBlock("svg", {
                width: "12",
                height: "12",
                viewBox: "0 0 12 12",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                vue.createElementVNode("path", {
                  d: "M2.50008 4.5H9.50008L6.35358 7.6465C6.25981 7.74024 6.13266 7.79289 6.00008 7.79289C5.86749 7.79289 5.74034 7.74024 5.64658 7.6465L2.50008 4.5Z",
                  fill: "currentColor"
                })
              ]))
            ]),
            _: 1
          }, 8, ["class"])
        ]),
        _: 2
      }, [
        _ctx.$slots.header ? {
          name: "header",
          fn: vue.withCtx(() => [
            vue.renderSlot(_ctx.$slots, "header")
          ])
        } : void 0,
        _ctx.$slots.footer ? {
          name: "footer",
          fn: vue.withCtx(() => [
            vue.renderSlot(_ctx.$slots, "footer")
          ])
        } : void 0,
        _ctx.$slots.empty ? {
          name: "empty",
          fn: vue.withCtx(() => [
            vue.renderSlot(_ctx.$slots, "empty")
          ])
        } : void 0,
        _ctx.$slots.loading ? {
          name: "loading",
          fn: vue.withCtx(() => [
            vue.renderSlot(_ctx.$slots, "loading")
          ])
        } : void 0
      ]), 1040, ["class", "onUpdate:modelValue", "onChange", "onOptionSelect", "onFocus", "onBlur", "onPopupScroll"]);
    };
  }
});
var ButtonSelect = /* @__PURE__ */ pluginVue_exportHelper["default"](_sfc_main, [["__file", "button-select.vue"]]);

exports["default"] = ButtonSelect;
//# sourceMappingURL=button-select2.js.map
