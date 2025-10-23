<template>
    <div class="card mt-4">
      <div class="card-body">
        <h5 class="card-title">Habit Statistics</h5>
        <p>Total Habits: {{ habits.length }}</p>
        <p>Completed Habits: {{ completedHabits }}</p>
        <p>Average Progress: {{ averageProgress }}%</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      habits: Array,  
    },
    computed: {
      completedHabits() {
        return this.habits.filter(habit => habit.progress === 100).length;
      },
      averageProgress() {
        if (this.habits.length === 0) return 0;
        const totalProgress = this.habits.reduce((acc, habit) => acc + habit.progress, 0);
        return (totalProgress / this.habits.length).toFixed(2);
      },
    },
  };
  </script>
  
  <style scoped>

  </style>
  