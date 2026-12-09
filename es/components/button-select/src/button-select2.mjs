import { defineComponent, ref, computed, openBlock, createBlock, unref, mergeProps, createSlots, withCtx, createElementVNode, normalizeClass, renderSlot, createElementBlock, createTextVNode, toDisplayString, createCommentVNode, createVNode } from 'vue';
import { omit } from 'lodash-unified';
import { ElSelect } from '../../select/index.mjs';
import { ElIcon } from '../../icon/index.mjs';
import { buttonSelectProps, buttonSelectEmits } from './button-select.mjs';
import _export_sfc from '../../../_virtual/plugin-vue_export-helper.mjs';
import { useNamespace } from '../../../hooks/use-namespace/index.mjs';
import { useFormDisabled } from '../../form/src/hooks/use-form-common-props.mjs';

const __default__ = defineComponent({ name: "ElButtonSelect", inheritAttrs: false });
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: buttonSelectProps,
  emits: buttonSelectEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const ns = useNamespace("button-select");
    const selectRef = ref();
    const visible = ref(false);
    const disabled = useFormDisabled();
    const selectProps = computed(() => omit(props, ["prefix"]));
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
      return openBlock(), createBlock(unref(ElSelect), mergeProps({
        ref_key: "selectRef",
        ref: selectRef
      }, { ...unref(selectProps), ..._ctx.$attrs }, {
        class: unref(ns).b(),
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
      }), createSlots({
        label: withCtx((scope) => [
          createElementVNode("span", {
            class: normalizeClass(unref(ns).e("content"))
          }, [
            renderSlot(_ctx.$slots, "default", {
              label: scope.label,
              value: scope.value,
              option: scope.item,
              visible: visible.value,
              disabled: unref(disabled)
            }, () => [
              _ctx.prefix || _ctx.$slots.prefix ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(unref(ns).e("prefix"))
              }, [
                renderSlot(_ctx.$slots, "prefix", {}, () => [
                  createTextVNode(toDisplayString(_ctx.prefix), 1)
                ])
              ], 2)) : createCommentVNode("v-if", true),
              createElementVNode("span", {
                class: normalizeClass(unref(ns).e("label"))
              }, toDisplayString(scope.label), 3)
            ])
          ], 2)
        ]),
        info: withCtx(() => [
          createVNode(unref(ElIcon), {
            class: normalizeClass([unref(ns).e("arrow"), unref(ns).is("expanded", visible.value)]),
            size: 12,
            color: "#2a3f4d"
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock("svg", {
                width: "12",
                height: "12",
                viewBox: "0 0 12 12",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createElementVNode("path", {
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
          fn: withCtx(() => [
            renderSlot(_ctx.$slots, "header")
          ])
        } : void 0,
        _ctx.$slots.footer ? {
          name: "footer",
          fn: withCtx(() => [
            renderSlot(_ctx.$slots, "footer")
          ])
        } : void 0,
        _ctx.$slots.empty ? {
          name: "empty",
          fn: withCtx(() => [
            renderSlot(_ctx.$slots, "empty")
          ])
        } : void 0,
        _ctx.$slots.loading ? {
          name: "loading",
          fn: withCtx(() => [
            renderSlot(_ctx.$slots, "loading")
          ])
        } : void 0
      ]), 1040, ["class", "onUpdate:modelValue", "onChange", "onOptionSelect", "onFocus", "onBlur", "onPopupScroll"]);
    };
  }
});
var ButtonSelect = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "button-select.vue"]]);

export { ButtonSelect as default };
//# sourceMappingURL=button-select2.mjs.map
