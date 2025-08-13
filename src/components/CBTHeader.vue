<!-- QuizHeader.vue -->
<template>
  <header class="quiz-header">
    <button @click="$emit('prev')" class="nav-btn">←</button>
    <span>Question {{ currentQuestion }} of {{ totalQuestions }}</span>
  </header>
</template>

<script>
export default {
  name: "QuizHeader",
  props: {
    currentQuestion: Number,
    totalQuestions: Number
  }
};
</script>

<style scoped>
.quiz-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  font-weight: bold;
  background: #f5f5f5;
}
.nav-btn {
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
}
</style>
