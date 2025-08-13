<template>
  <main>
     <QuizHeader :currentQuestion="currentQuestion" :totalQuestions="totalQuestions" @prev="prevQuestion" />
  <div class="quiz-container" id="quiz-container" style="display: block;">
    <div class="quiz-layout">
      <!-- Sidebar Navigation -->
      <!-- <div class="quiz-sidebar">
        <div id="quiz-navigation"></div>

        <div class="navigation">
          <button id="prev-btn" onclick="prevQuestion()">Previous</button> <br>
          <button id="skip-btn" onclick="skipQuestion()">Skip</button> <br>
          <button id="next-btn" onclick="nextQuestion()">Next</button> <br>
          <button id="submit-btn" onclick="submitQuiz()">Submit</button>
        </div>

      </div> -->


      <!-- Main Quiz Area -->
      <div class="quiz-content" id="quiz-container">

         <div id="progress" class="progress">Question 1 of 3</div>
        <h3 id="question" v-if="loading">Loading questions...</h3>
        <h3 id="question" v-else-if="error"> {{ error }}</h3>

         <div v-for="con in content" :key="con.id">

        <h3 id="question"> {{ con.question }}</h3>



        <form >
          <div id="options" class="options" v-for="(value, index) in con.options" :key="index">
            {{ value }}
          </div>
        </form>

       </div>
      </div>
    </div>

  </div>
  <QuizFooter
      :currentQuestion="currentQuestion"
      :totalQuestions="totalQuestions"
      @next="nextQuestion"
      @skip="skipQuestion"
      @submit="submitQuiz"></QuizFooter>
  </main>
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

import {useContent} from "../composable/useContent"

const {content, loading, error} = useContent()
let questions = content;
console.log(questions)
// let currentQuestion = 0;
// // let score = 0;
// let userAnswers = []; // Track user selections
// console.log(questions)
// async function loadQuestions() {
//   try {
//     const response = await fetch('questions.json');
//     if (!response.ok) {
//       throw new Error('Failed to load questions');
//     }
//     questions = await response.json();
//     displayQuestion();
//   } catch (error) {
//     console.error('Error loading questions:', error);
//     document.getElementById('quiz-container').innerHTML = `
//       <div class="error">Failed to load questions. Please try again later.</div>
//     `;
//   }
// }
</script>


<style lang="scss" scoped>
/**------------------------------Result page------------------------------**/
.result-container {
  text-align: center;
  height: 80vh;
  padding: 0px;
  font-family: Arial, sans-serif;
}

.progress-meter {
  width: 200px;
  height: 100px;
  margin: 0 auto;
  padding: 30px;
}

.percentage-label {
  font-size: 2em;
  font-weight: bold;
  margin-top: -20px;
}

.result-text {
  margin-top: 10px;
  font-size: 1.2em;
}

.reset-container button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #007bff;
  border: none;
  border-radius: 5px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.reset-container button:hover {
  background-color: #0056b3;
}

.progress-arc {
  transition: stroke-dashoffset 1s ease-out;
}






/**--------------------the quiz content styling--------------------------------**/

.progress {
  margin-bottom: 20px;
  font-weight: bold;
  color: #666;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.option-btn {
  padding: 10px;
  background: #f0f0f0;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.option-btn:hover {
  background: #e0e0e0;
}


.error {
  color: red;
  font-weight: bold;
}


.quiz-container {
      /* max-width: 900px; */
      /* height: 100vh; */
      margin: auto;
      /* background: red; */
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

  .option-label {
      display: block;
      padding: 10px;
      border: 2px solid #ccc;
      border-radius: 8px;
      margin-bottom: 10px;
      cursor: pointer;
      transition: all 0.3s;
      background-color: #fff;
    }

    .option-label:hover {
      border-color: #00bceb;
      background-color: #f1f7ff;
    }

    .option-label .selected{
      background-color: red;
      border-color: re;
    }

    input[type="radio"] {
      margin-right: 10px;

    }

    .option-label.selected {
  background-color: #00bceb;

  border-color: #00bceb;
}

.option-label.selected input[type="radio"] {
  accent-color: white;

}

/**------------------------------------Navigation button at the top--------------------------------**/
.quiz-layout {
  display: flex;
  max-width: 1000px;
  margin: auto;
  gap: 20px;
  height: 80vh;
}

/* Sidebar for question buttons */
.quiz-sidebar {
  width: 200px;
  border-right: 1px solid #ddd;
  padding-right: 10px;
  /* overflow-y: auto; */
}

/* Display buttons in vertical columns of 5 */
#quiz-navigation {
  display: grid;
  grid-template-rows: repeat(5, auto);
  grid-auto-flow: column;
  gap: 10px;
}

/* Quiz main area */
.quiz-content {
  flex-grow: 1;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  background-color: white;
}

/* Keep the button styles */
.nav-btn {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background: red;
  cursor: pointer;
  width: 100%;
  text-align: center;
}

.nav-btn.current {
  background: #007bff;
  color: white;
}

.nav-btn.answered {
  background: #28a745;
  color: white;
}


/**----------------------Previous, submit, next button------------------------------------------**/
.navigation {
  margin-top: 20px;
  display: block;
  justify-content: space-between;
  gap: 10px;
}

.navigation button {
  width: 100%;
  margin-bottom: 10px;
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  background-color: #007bff;
  color: white;
  font-weight: bold;
  transition: background 0.3s;
}

.navigation button:hover {
  background-color: #0056b3;
}


</style>
