<!-- QuizPage.vue -->
<template>
  <div>
    <QuizHeader :currentQuestion="currentQuestion" :totalQuestions="totalQuestions" @prev="prevQuestion" />

    <!-- Question content would go here -->
    <div class="question-body">
      <h2>Question {{ currentQuestion }}</h2>
      <p>Question text...</p>
    </div>

    <QuizFooter
      :currentQuestion="currentQuestion"
      :totalQuestions="totalQuestions"
      @next="nextQuestion"
      @skip="skipQuestion"
      @submit="submitQuiz"
    />
  </div>
</template>

<script>
import QuizHeader from "../components/CBTHeader.vue";
import QuizFooter from "../components/CBTFooter.vue";

export default {
  name: "QuizPage",
  components: { QuizHeader, QuizFooter },
  data() {
    return {
      currentQuestion: 1,
      totalQuestions: 5
    };
  },
  methods: {
    prevQuestion() {
      if (this.currentQuestion > 1) {
        this.currentQuestion--;
      }
    },
    nextQuestion() {
      if (this.currentQuestion < this.totalQuestions) {
        this.currentQuestion++;
      }
    },
    skipQuestion() {
      this.nextQuestion();
    },
    submitQuiz() {
      alert("Quiz submitted!");
    }
  }
};
</script>
