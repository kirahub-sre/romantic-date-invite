<template>
  <div class="glass-card">
    <div class="emoji-header">❤️</div>
    <h1 class="main-title">Do you wanna date with me?</h1>
    
    <div class="button-group">
      <button class="btn btn-pink" @click="selectOption('Yes 💖')">
        Yes 💖
      </button>
      <button class="btn btn-blue" @click="selectOption('Yes, but blue 💙')">
        Yes, but this one is blue 💙
      </button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['select-choice']);

const selectOption = (choice) => {
  emit('select-choice', choice);
};
</script>

<style scoped>
.emoji-header {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  animation: bounce 2s infinite ease-in-out;
}

.main-title {
  color: #d81b60;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 2.5rem;
  line-height: 1.4;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.btn {
  border: none;
  border-radius: 50px;
  padding: 1.1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn:active {
  transform: scale(0.95);
}

.btn-pink {
  background-color: #FF69B4;
}

.btn-pink:hover {
  background-color: #ff4fa1;
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 8px 20px rgba(255, 105, 180, 0.4);
}

.btn-blue {
  background-color: #4A90E2;
}

.btn-blue:hover {
  background-color: #357ebd;
  transform: translateY(-4px) scale(1.03);
  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.4);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@media (min-width: 480px) {
  .main-title {
    font-size: 2.2rem;
  }
}
</style>