<template>
  <div class="glass-card success-card">
    <div class="success-hearts">
      <span class="mini-heart h1">💖</span>
      <span class="mini-heart h2">💝</span>
      <span class="mini-heart h3">✨</span>
    </div>
    
    <h2 class="celebration-title">Yay!! I can't wait to see you ❤️</h2>
    <p class="celebration-subtext">Our beautiful date details are officially saved and on their way!</p>
  </div>
</template>

<style scoped>
.success-card {
  padding: 3rem 2rem;
}

.success-hearts {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 1rem;
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.mini-heart {
  display: inline-block;
}

.h1 { animation: hop 1.2s infinite ease-in-out; }
.h2 { animation: hop 1.2s infinite ease-in-out 0.3s; }
.h3 { animation: hop 1.2s infinite ease-in-out 0.6s; }

.celebration-title {
  color: #d81b60;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 1rem;
}

.celebration-subtext {
  color: #a04263;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.6;
}

@keyframes hop {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(15deg); }
}
</style>