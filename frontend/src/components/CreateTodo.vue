<script setup>
import { ref } from 'vue'

const emit = defineEmits({
  create: (name) => typeof name === 'string' && name.trim().length > 0,
})

const name = ref('')
const typing = ref(false)
const errorMessage = ref('')

function submitTodo() {
  const trimmedName = name.value.trim()

  if (!trimmedName) {
    errorMessage.value = 'Please enter a todo name.'
    return
  }

  if (trimmedName.length > 255) {
    errorMessage.value = 'Todo name must be 255 characters or less.'
    return
  }

  emit('create', trimmedName)

  name.value = ''
  typing.value = false
  errorMessage.value = ''
}
</script>

<template>
  <section class="mb-4">
    <h1 class="h3 mb-3">Create Todo</h1>

    <form @submit.prevent="submitTodo">
      <label for="todo-name" class="form-label">Todo name</label>

      <input
        id="todo-name"
        v-model="name"
        type="text"
        class="form-control"
        placeholder="What do you want to do?"
        maxlength="255"
        autocomplete="off"
        @input="typing = true"
      />

      <div class="form-text" v-if="typing">Press Enter or click Add Todo to save.</div>

      <p v-if="errorMessage" class="text-danger mt-2 mb-0">
        {{ errorMessage }}
      </p>

      <button type="submit" class="btn btn-primary mt-3">Add Todo</button>
    </form>
  </section>
</template>
