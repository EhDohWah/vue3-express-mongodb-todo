<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  todos: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits({
  update: (todo) => Boolean(todo?._id),
  delete: (id) => typeof id === 'string',
})

const draftNames = reactive({})

watch(
  () => props.todos,
  (todos) => {
    for (const todo of todos) {
      draftNames[todo._id] = todo.name
    }
  },
  {
    immediate: true,
    deep: true,
  },
)

function updateName(todo) {
  const nextName = draftNames[todo._id]?.trim()

  if (!nextName) {
    draftNames[todo._id] = todo.name
    return
  }

  emit('update', {
    ...todo,
    name: nextName,
  })
}

function toggleDone(todo, event) {
  emit('update', {
    ...todo,
    done: event.target.checked,
  })
}

function deleteSelectedTodo(id) {
  emit('delete', id)
}
</script>

<template>
  <section>
    <h2 class="h4 mb-3">Todo List</h2>

    <div v-if="loading" class="alert alert-info">Loading todos...</div>

    <div v-else-if="todos.length === 0" class="alert alert-success">
      No todos yet. Add your first task above.
    </div>

    <div v-else class="list-group">
      <div
        v-for="todo in todos"
        :key="todo._id"
        class="list-group-item d-flex gap-2 align-items-center"
      >
        <input
          class="form-check-input mt-0"
          type="checkbox"
          :checked="todo.done"
          :aria-label="`Mark ${todo.name} as done`"
          @change="toggleDone(todo, $event)"
        />

        <input
          v-model="draftNames[todo._id]"
          type="text"
          class="form-control"
          :class="{ 'text-decoration-line-through text-muted': todo.done }"
          @keyup.enter="updateName(todo)"
          @blur="updateName(todo)"
        />

        <button
          type="button"
          class="btn btn-outline-danger"
          :aria-label="`Delete ${todo.name}`"
          @click="deleteSelectedTodo(todo._id)"
        >
          Delete
        </button>
      </div>
    </div>
  </section>
</template>
