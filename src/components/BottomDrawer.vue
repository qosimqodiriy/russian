<template>
  <Teleport to="body">
    <transition name="drawer">
      <div v-if="open" class="fixed inset-0 z-50 flex items-end justify-center bg-black/40" @click.self="$emit('close')">
        <div
          class="drawer-panel max-h-[85dvh] w-full max-w-[600px] overflow-y-auto rounded-t-3xl bg-bg px-4 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+20px)]"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <div class="mx-auto mb-3 h-[5px] w-9 rounded-full bg-muted/50"></div>
          <div class="relative mb-4 text-center text-[17px] font-semibold">
            {{ title }}
            <button class="absolute right-0 top-0 font-normal text-accent active:opacity-50" @click="$emit('close')">Yopish</button>
          </div>
          <slot />
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script>
export default {
  name: 'BottomDrawer',
  props: {
    open: Boolean,
    title: { type: String, required: true },
  },
  emits: ['close'],
  watch: {
    open(v) { document.body.style.overflow = v ? 'hidden' : '' },
  },
  mounted() {
    window.addEventListener('keydown', this.onKey)
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey)
    document.body.style.overflow = ''
  },
  methods: {
    onKey(e) { if (this.open && e.key === 'Escape') this.$emit('close') },
  },
}
</script>
