<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { NButton, NSpin, NAlert } from 'naive-ui'
import {
  fetchRandomBreedImage,
  fetchBreedDescription,
} from '../services/dogApi'

const route = useRoute()
const router = useRouter()

const breed = route.params.name
const imageLoaded = ref(false)

const { data: imageUrl, isLoading, isError } = useQuery({
  queryKey: ['breed-image', breed],
  queryFn: () => fetchRandomBreedImage(breed),
})
const { data: description } = useQuery({
  queryKey: ['breed-description', breed],
  queryFn: () => fetchBreedDescription(breed),
})
</script>

<template>
  <main class="page">
    <section class="detail">
<button class="back-button" @click="router.push('/')">
  ← Explore breeds
</button>

      <div class="detail-grid">
        <div>
          <p class="eyebrow">Breed detail</p>
          <h1>{{ breed }}</h1>
          <p class="text">
             {{ description }}
          </p>
        </div>

        <div class="image-card">
          <div v-if="isLoading" class="loading">
            <n-spin size="large" />
          </div>

          <n-alert v-else-if="isError" title="Error" type="error">
            Failed to load breed image.
          </n-alert>

          <img
            v-else
            :src="imageUrl"
            :alt="breed"
            :class="{ loaded: imageLoaded }"
            @load="imageLoaded = true"
          />
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fff3e7, #f7e6ff);
  padding: 32px;
}

.detail {
  max-width: 1200px;
  margin: 0 auto;
  background: #fffaf4;
  border-radius: 32px;
  padding: 36px;
  box-shadow: 0 24px 70px rgba(50, 20, 80, 0.12);
}

.back-button {
  border: none;
  background: #202020;
  color: white;
  padding: 14px 22px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s ease;
  margin-bottom: 40px;
}

.back-button:hover {
  transform: translateY(-2px);
  background: #9b5de5;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 520px;
  gap: 48px;
  align-items: center;
}

.eyebrow {
  color: #9b5de5;
  font-weight: 900;
  letter-spacing: 2px;
  text-transform: uppercase;
}

h1 {
  text-transform: capitalize;
  font-size: clamp(64px, 10vw, 120px);
  line-height: 0.9;
  letter-spacing: -6px;
  margin: 0;
  color: #202020;
}

.text {
  max-width: 480px;
  color: #555;
  font-size: 18px;
  line-height: 1.6;
}

.image-card {
  height: 520px;
  border-radius: 32px;
  overflow: hidden;
  background: #ffc857;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading {
  padding: 80px;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.7s ease;
}

img.loaded {
  opacity: 1;
}

@media (max-width: 900px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .image-card {
    height: 420px;
  }
}
</style>