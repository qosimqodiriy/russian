<template>
  <div
    class="fixed inset-x-0 z-20 border-t-[0.5px] border-line bg-bar backdrop-blur-xl"
    :class="aboveTabs ? 'bottom-[var(--tabbar)] py-3' : 'bottom-0 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+12px)]'"
  >
    <div class="mx-auto flex max-w-[600px] flex-col gap-2 px-4"><slot /></div>
  </div>
</template>

<script>
export default {
  name: 'BottomBar',
  props: { aboveTabs: Boolean },
}
</script>
