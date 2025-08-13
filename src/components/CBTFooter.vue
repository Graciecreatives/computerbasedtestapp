<template>
  <footer class="quiz-footer">
    <span>Question {{ currentQuestion }} of {{ totalQuestions }}</span>
    <div class="footer-buttons">
      <button
        @click="$emit('prev')"
        :disabled="currentQuestion === 1"
      >
        Previous
      </button>
      <button @click="$emit('skip')">Skip Question</button>
      <button
        v-if="currentQuestion < totalQuestions"
        @click="$emit('next')"
      >
        Next
      </button>
      <button
        v-else
        @click="$emit('submit')"
      >
        Submit
      </button>
    </div>
  </footer>
</template>

<script>
export default {
  name: "QuizFooter",
  props: {
    currentQuestion: Number,
    totalQuestions: Number
  }
};
</script>

<style scoped>
.quiz-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background: #f5f5f5;
  border-top: 1px solid #ddd;
}
.footer-buttons button {
  margin-left: 10px;
}
.footer-buttons button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
