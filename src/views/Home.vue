<template>
    <div class="container">
      <h1 class="my-4">Habit Tracker</h1>
      <HabitForm @add-habit="addHabit" />
      <div class="row">
        <HabitCard
          v-for="habit in habits"
          :key="habit.id"
          :habit="habit"
          @delete-habit="deleteHabit"
          @update-habit="updateHabit"
        />
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  import HabitCard from '../components/HabitCard.vue';
import HabitForm from '../components/HabitForm.vue';

  
  export default {
    components: {
      HabitCard,
      HabitForm,
    },
    data() {
      return {
        habits: [],
        isLoading: true,
        error: null,
      };
    },
    mounted() {
      this.fetchHabits();
    },
    methods: {
      async fetchHabits() {
        try {
          const response = await axios.get('https://api.example.com/habits');
          this.habits = response.data;
        } catch (error) {
          this.error = 'Error fetching habits';
          console.error(error);
        } finally {
          this.isLoading = false;
        }
      },
      addHabit(newHabit) {
        this.habits.push(newHabit);
        this.saveHabits();
      },
      deleteHabit(habitId) {
        this.habits = this.habits.filter(habit => habit.id !== habitId);
        this.saveHabits();
      },
      updateHabit(updatedHabit) {
        const index = this.habits.findIndex(habit => habit.id === updatedHabit.id);
        if (index !== -1) {
          this.habits[index] = updatedHabit;
          this.saveHabits();
        }
      },
      saveHabits() {
        axios.put('https://api.example.com/habits', this.habits)
          .then(() => console.log('Habits updated!'))
          .catch(error => console.error('Error updating habits:', error));
      },
    },
  };
  </script>
  
  <style scoped>
  
  </style>
  