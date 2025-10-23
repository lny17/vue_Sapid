<template>
  <div class="col-12 col-md-4 mb-3">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">{{ habit.name }}</h5>
        <p class="card-text">Progress: {{ habit.progress }}%</p>
        <router-link :to="'/habit/' + habit.id" class="btn btn-primary">View Details</router-link>
        <button @click="deleteHabit" class="btn btn-danger ml-2">Delete</button>
        <button @click="editHabit" class="btn btn-warning ml-2">Edit</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  props: {
    habit: Object,
  },
  methods: {
    async deleteHabit() {
      try {
        await axios.delete(`https://api.example.com/habits/${this.habit.id}`);
        this.$emit('delete-habit', this.habit.id);
      } catch (error) {
        console.error('Error deleting habit:', error);
      }
    },
    async editHabit() {
      const newProgress = prompt("Enter new progress value (0-100):", this.habit.progress);
      if (newProgress !== null && !isNaN(newProgress)) {
        const updatedHabit = { ...this.habit, progress: parseInt(newProgress) };
        try {
          await axios.put(`https://api.example.com/habits/${this.habit.id}`, updatedHabit);
          this.$emit('update-habit', updatedHabit);
        } catch (error) {
          console.error('Error updating habit:', error);
        }
      }
    },
  },
};
</script>

<style scoped>

</style>
