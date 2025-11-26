<script setup>
import { ref, watch, nextTick } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  ariaLabel: { type: String, default: 'Modal' },
});

const emit = defineEmits(['update:modelValue']);
const panel = ref(null);

function close() {
  emit('update:modelValue', false);
}

watch(() => props.modelValue, async (abierto) => {
  if (abierto) {
    await nextTick();
    panel.value?.focus();
  }
});
</script>
<template>
<teleport to="body">
    <div v-if="modelValue" class="modal-backdrop" @click.self="close">
      <div
        class="modal-panel"
        ref="panel"
        role="dialog"
        aria-modal="true"
        :aria-label="title || ariaLabel"
        @keydown.esc.prevent="close"
        tabindex="-1"
      >
        <header class="modal-header">
          <h3 class="modal-title">{{ title }}</h3>
          <button class="close-btn" @click="close" aria-label="Cerrar">×</button>
        </header>

        <section class="modal-body">
          <slot />
          <p v-if="message">{{ message }}</p>
        </section>

        <footer class="modal-footer">
          <slot name="footer">
            <button @click="close">Cerrar</button>
          </slot>
        </footer>
      </div>
    </div>
  </teleport>

</template>
<style>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

/* Caja del modal */
.modal-content {
  background: white;
  width: 350px;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  animation: popup 0.25s ease-out;
}

/* Animación suave */
@keyframes popup {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* Título */
.modal-title {
  margin-bottom: 10px;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
}

/* Cuerpo */
.modal-body {
  font-size: 16px;
  text-align: center;
  padding: 10px;
}

/* Pie y botón */
.modal-footer {
  text-align: center;
  margin-top: 15px;
}

.btn-close {
  background: #d9534f;
  border: none;
  color: white;
  padding: 10px 15px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-close:hover {
  background: #b52b27;
}
</style>
