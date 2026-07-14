<template>
  <div class="glass-card form-container">
    <h2 class="form-title">Let's plan our special day ✨</h2>
    
    <form @submit.prevent="submitForm" class="romantic-form">
      <div class="form-field">
        <label for="date">Which weekend would you like?</label>
        <input 
          type="date" 
          id="date" 
          v-model="formData.date" 
          @change="validateDate"
          :class="{ 'input-error': errors.date }"
          required
        />
        <span class="note">Weekend only (Saturday or Sunday)</span>
        <span v-if="errors.date" class="error-msg">{{ errors.date }}</span>
      </div>

      <div class="form-field">
        <label for="time">What time works best?</label>
        <input 
          type="time" 
          id="time" 
          v-model="formData.time"
          required
        />
      </div>

      <div class="form-field">
        <label for="place">Where should we go?</label>
        <select 
          id="place" 
          v-model="formData.place" 
          required
        >
          <option value="" disabled selected>Select a destination...</option>
          <option value="အမျိုးသားဥယျာဉ်">အမျိုးသားဥယျာဉ်</option>
          <option value="Shopping Mall">Shopping Mall</option>
          <option value="The Forest">The Forest</option>
          <option value="Any Place">Any Other Place ??</option>
        </select>
      </div>

      <Transition name="slide">
        <div v-if="formData.place === 'Any Place'" class="form-field custom-input">
          <label for="customPlace">Tell me your favorite place</label>
          <input 
            type="text" 
            id="customPlace" 
            placeholder="e.g. A cozy library cafe..." 
            v-model="formData.customPlace"
            required
          />
        </div>
      </Transition>

      <div class="form-field">
        <label for="note">Sweet Note</label>
        <textarea 
          id="note" 
          rows="3" 
          placeholder="Anything you want to tell me..." 
          v-model="formData.note"
        ></textarea>
      </div>

      <button type="submit" class="submit-btn" :disabled="isSending">
        <span v-if="!isSending">Send My Answer ❤️</span>
        <span v-else class="loader">Sending RSVP...</span>
      </button>

      <div v-if="errors.submit" class="error-msg center-error">{{ errors.submit }}</div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import emailjs from '@emailjs/browser';

const props = defineProps({
  choice: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['submitted']);

const formData = reactive({
  date: '',
  time: '',
  place: '',
  customPlace: '',
  note: ''
});

const errors = reactive({
  date: '',
  submit: ''
});

const isSending = ref(false);

const validateDate = () => {
  if (!formData.date) return false;
  
  const selectedDate = new Date(formData.date);
  const day = selectedDate.getUTCDay(); // 0 = Sunday, 6 = Saturday

  if (day !== 0 && day !== 6) {
    errors.date = 'Please pick a Saturday or Sunday! 🌸';
    return false;
  } else {
    errors.date = '';
    return true;
  }
};

const submitForm = async () => {
  if (!validateDate()) return;

  isSending.value = true;
  errors.submit = '';

  // Prepare variables for email send matching config below
  const templateParams = {
    selected_button: props.choice,
    date: formData.date,
    time: formData.time,
    place: formData.place === 'Any Place' ? formData.customPlace : formData.place,
    note: formData.note || 'No custom notes left.'
  };

  try {
    /* ======================================================
      ⚠️ EMAILJS CONFIGURATION
      Please replace the strings below with your own 
      credentials from your EmailJS Account Dashboard.
      ======================================================
    */
    const SERVICE_ID = 'service_arycwsm';
    const TEMPLATE_ID = 'template_xljklwa';
    const PUBLIC_KEY = 'sbgKtDWYSEm7HjhTN';

    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY
    );

    emit('submitted');
  } catch (error) {
    console.error('EmailJS Error:', error);
    errors.submit = 'Failed to send RSVP. Please check API keys or try again! 🥺';
  } finally {
    isSending.value = false;
  }
};
</script>

<style scoped>
.form-container {
  max-width: 500px;
  padding: 2rem 1.5rem;
}

.form-title {
  color: #d81b60;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

.romantic-form {
  text-align: left;
}

.form-field {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
}

label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #a04263;
  margin-bottom: 0.4rem;
}

input, select, textarea {
  border: 1px solid rgba(255, 105, 180, 0.3);
  border-radius: 12px;
  padding: 0.75rem 1rem;
  font-size: 0.95rem;
  background: rgba(255, 255, 255, 0.7);
  color: #5d2538;
  outline: none;
  transition: all 0.3s;
}

input:focus, select:focus, textarea:focus {
  border-color: #ff69b4;
  background: white;
  box-shadow: 0 0 8px rgba(255, 105, 180, 0.2);
}

.note {
  font-size: 0.75rem;
  color: #7d7d7d;
  margin-top: 0.3rem;
  font-style: italic;
}

.error-msg {
  color: #e63946;
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 0.3rem;
}

.center-error {
  text-align: center;
  margin-top: 1rem;
}

.input-error {
  border-color: #e63946;
}

.submit-btn {
  width: 100%;
  border: none;
  border-radius: 50px;
  padding: 1.1rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  background: #FF69B4;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(255, 105, 180, 0.25);
  margin-top: 0.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.submit-btn:hover:not(:disabled) {
  background: #ff4fa1;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 105, 180, 0.4);
}

.submit-btn:disabled {
  background: #ffb3d1;
  cursor: not-allowed;
}

/* Conditional input slide animation */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease-out;
}
.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Loader styling */
.loader {
  display: inline-block;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

@media (min-width: 480px) {
  .form-container {
    padding: 2.5rem;
  }
}
</style>