<template>
  <div class="container">
    <h2>{{ habit.name }}</h2>
    <p>Progress: {{ habit.progress }}%</p>
    <button @click="goBack" class="btn btn-secondary">Back to Habits</button>
  </div>
</template>

<script>
export default {
  props: ['habit'],
  created() {
    const habitId = this.$route.params.id;
    const habits = JSON.parse(localStorage.getItem('habits')) || [];
    this.habit = habits.find(habit => habit.id === parseInt(habitId));
  },
  methods: {
    goBack() {
      this.$router.push('/');
    },
  },
};
</script>

<style scoped>

</style>
