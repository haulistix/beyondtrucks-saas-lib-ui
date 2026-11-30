'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var vue = require('vue');

function useFloatingSelection(props, {
  expanded,
  selectRef
}) {
  const floating = vue.computed(() => props.multiple && expanded.value);
  const floatingMinHeight = vue.ref();
  vue.watch(floating, (open) => {
    floatingMinHeight.value = open && selectRef.value ? `${selectRef.value.offsetHeight}px` : void 0;
  }, { flush: "sync" });
  return { floating, floatingMinHeight };
}

exports.useFloatingSelection = useFloatingSelection;
//# sourceMappingURL=useFloatingSelection.js.map
