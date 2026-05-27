<script setup>
import { onMounted, ref } from 'vue'

import CreateTodo from './components/CreateTodo.vue'
import TodoList from './components/TodoList.vue'
import { createTodo, deleteTodo, getTodos, updateTodo } from './services/todo-service'

const todos = ref([])
const loading = ref(false)
const errorMessage = ref('')

async function fetchTodos() {
  loading.value = true
  errorMessage.value = ''

  try {
    todos.value = await getTodos()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Unable to load todos. Please check if the API server is running.'
  } finally {
    loading.value = false
  }
}

async function handleCreateTodo(name) {
  errorMessage.value = ''

  try {
    await createTodo(name)
    await fetchTodos()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Unable to create todo.'
  }
}

async function handleUpdateTodo(todo) {
  errorMessage.value = ''

  try {
    await updateTodo(todo._id, {
      name: todo.name,
      done: todo.done,
    })

    await fetchTodos()
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Unable to update todo.'
  }
}

async function handleDeleteTodo(id) {
  errorMessage.value = ''

  try {
    await deleteTodo(id)
    todos.value = todos.value.filter((todo) => todo._id !== id)
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Unable to delete todo.'
  }
}

onMounted(fetchTodos)
</script>

<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <div class="card shadow-sm">
          <div class="card-body p-4">
            <CreateTodo @create="handleCreateTodo" />

            <div v-if="errorMessage" class="alert alert-danger">
              {{ errorMessage }}
            </div>

            <TodoList
              :todos="todos"
              :loading="loading"
              @update="handleUpdateTodo"
              @delete="handleDeleteTodo"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
