import type { Ref } from 'vue';
export declare function useFloatingSelection(props: {
    multiple: boolean;
}, { expanded, selectRef, }: {
    expanded: Ref<boolean>;
    selectRef: Ref<HTMLElement | undefined>;
}): {
    floating: import("vue").ComputedRef<boolean>;
    floatingMinHeight: Ref<string | undefined>;
};
