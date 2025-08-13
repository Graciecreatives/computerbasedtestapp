

<template>
  <div id="firstpage">
    <div class="container">
      <h1>Module 1 Test</h1>
      <div class="instruction">
        <p>
          <strong>Instructions</strong>
        </p>
        <ul>
          <li>
            The exam consists of
            <strong>15</strong> questions and
            <strong>70%</strong> is required to pass
          </li>
          <li>
            You have
            <strong>unlimited attempts to pass the exam</strong>
          </li>
          <li>
            You have
            <strong>no</strong> time limit per attempt to pass the exam
          </li>
        </ul>
      </div>
      <p class="text-center">
        <router-link class="startbtn" id="startbutton" to="/cbtquestion">Start</router-link>
      </p>
    </div>


  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
#firstpage {
  height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  /* background-color: #f0f2f5; Optional background */
  padding: 20px;
}

/* Content wrapper */
.container {
  width: 100%;
  /* max-width: 600px; */
  background-color: #fff;
  /* padding: 30px; */
  /* border-radius: 8px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1); */
}

/* Heading */
.container h1 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
}

/* Instructions box */
.instruction {
  background-color: #f8f9fa;
  padding: 16px;

  font-size: 16px;
}

/* Centered button container */
.text-center {
  text-align: center;
}

/* Start button styling */
.startbtn {
  background-color: #6abf4b;
  width: 150px;
  text-align: center;
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  cursor: pointer;
}

.startbtn:hover {
  background-color: #63af47;
  color: black;
}
</style>
