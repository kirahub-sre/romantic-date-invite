<template>
  <div class="app-wrapper">
    <div class="ambient-container">
      <span 
        v-for="(heart, index) in hearts" 
        :key="'h' + index" 
        class="floating-heart"
        :style="heart.style"
      >❤️</span>
      <span 
        v-for="(sparkle, index) in sparkles" 
        :key="'s' + index" 
        class="sparkle"
        :style="sparkle.style"
      ></span>
    </div>

    <main class="main-content">
      <Transition name="fade" mode="out-in">
        <Home 
          v-if="currentStep === 'home'" 
          @select-choice="handleChoice" 
        />
        <DateForm 
          v-else-if="currentStep === 'form'" 
          :choice="selectedChoice" 
          @submitted="handleFormSubmitted" 
        />
        <Success 
          v-else-if="currentStep === 'success'" 
        />
      </Transition>
    </main>

    <footer class="romantic-footer">
      <p>Made with ❤️ just for you</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Home from './components/Home.vue';
import DateForm from './components/DateForm.vue';
import Success from './components/Success.vue';

const currentStep = ref('home'); // 'home' | 'form' | 'success'
const selectedChoice = ref('');

const hearts = ref([]);
const sparkles = ref([]);

const handleChoice = (choice) => {
  selectedChoice.value = choice;
  currentStep.value = 'form';
};

const handleFormSubmitted = () => {
  currentStep.value = 'success';
};

// Generate randomized background effects on mount
onMounted(() => {
  // Generate Hearts
  for (let i = 0; i < 15; i++) {
    hearts.value.push({
      style: {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 8}s`,
        fontSize: `${Math.random() * 1 + 1}rem`,
        animationDuration: `${Math.random() * 4 + 6}s`
      }
    });
  }

  // Generate Sparkles
  for (let i = 0; i < 20; i++) {
    sparkles.value.push({
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 3}s`
      }
    });
  }
});
</script>

<style scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  align-items: center;
  justify-content: center;
}

.main-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  flex: 1;
}

.romantic-footer {
  position: relative;
  z-index: 10;
  padding: 1.5rem;
  color: #d84b80;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  animation: pulse 3s infinite ease-in-out;
}

@keyframes pulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; }
}
</style>