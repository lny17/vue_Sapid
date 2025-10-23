<template>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="habitName" class="form-label">Habit Name</label>
        <input 
          type="text" 
          v-model="habit.name" 
          class="form-control" 
          id="habitName" 
          required 
        />
      </div>
      <div class="mb-3">
        <label for="habitProgress" class="form-label">Progress (0-100)</label>
        <input 
          type="number" 
          v-model="habit.progress" 
          class="form-control" 
          id="habitProgress" 
          required 
          min="0" 
          max="100" 
        />
      </div>
      <button type="submit" class="btn btn-primary">Add Habit</button>
    </form>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        habit: {
          name: '',
          progress: 0,
        },
      };
    },
    methods: {
     
      async handleSubmit() {
        const newHabit = { ...this.habit, id: Date.now() }; 
        try {
         
          const response = await axios.post('https://api.myapp.com/habits', newHabit);
          
          
          this.$emit('add-habit', response.data);
          this.resetForm();  
        } catch (error) {
          console.error('Error adding habit:', error);
        }
      },
      
      resetForm() {
        this.habit.name = '';
        this.habit.progress = 0;
      },
    },
  };
  </script>
  
  <style scoped>
 
  </style>
  