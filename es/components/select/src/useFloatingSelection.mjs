import { computed, ref, watch } from 'vue';

function useFloatingSelection(props, {
  expanded,
  selectRef
}) {
  const floating = computed(() => props.multiple && expanded.value);
  const floatingMinHeight = ref();
  watch(floating, (open) => {
    floatingMinHeight.value = open && selectRef.value ? `${selectRef.value.offsetHeight}px` : void 0;
  }, { flush: "sync" });
  return { floating, floatingMinHeight };
}

export { useFloatingSelection };
//# sourceMappingURL=useFloatingSelection.mjs.map
