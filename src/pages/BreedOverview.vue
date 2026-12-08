<script setup>
import { computed, ref } from 'vue'
import heroDog from '../assets/Figusia_pupusia.jpeg'
import { useQuery } from '@tanstack/vue-query'
import { NSpin, NAlert } from 'naive-ui'
import { fetchBreeds } from '../services/dogApi'

const search = ref('')

const { data: breeds, isLoading, isError } = useQuery({
  queryKey: ['breeds'],
  queryFn: fetchBreeds,
})

const filteredBreeds = computed(() => {
  if (!breeds.value) return []

  return breeds.value.filter((breed) =>
    breed.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<template>
  <main class="page">
    <section class="hero">
      <div class="hero-content">
        <div>
          <p class="eyebrow">Dog CEO API</p>
          <h1>Find your next favorite dog breed.</h1>
        </div>

        <div class="hero-card">
          <img :src="heroDog" alt="Dog" />
        </div>
      </div>
    </section>

    <section class="content">
      <div v-if="isLoading" class="loading">
        <n-spin size="large" />
      </div>

      <n-alert v-else-if="isError" title="Error" type="error">
        Failed to load dog breeds.
      </n-alert>

      <template v-else>
        <div class="search-wrapper">
          <input
            v-model="search"
            type="text"
            placeholder="Search dog breeds..."
            aria-label="Search dog breeds"
            class="search-input"
          />
        </div>

        <div v-if="filteredBreeds.length === 0" class="empty-state">
          No dog breeds found.
        </div>

        <div v-else class="breed-grid">
          <RouterLink
            v-for="breed in filteredBreeds"
            :key="breed"
            class="breed-card"
            :to="`/breed/${breed}`"
          >
            <div class="circle">🐾</div>
            <h2>{{ breed }}</h2>
            <p>View breed</p>
          </RouterLink>
        </div>
      </template>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fff3e7, #f7e6ff);
  padding: 32px;
}

.hero {
  max-width: 1200px;
  margin: 0 auto 32px;
  background: #fffaf4;
  border-radius: 32px;
  padding: 36px;
  box-shadow: 0 24px 70px rgba(50, 20, 80, 0.12);
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 40px;
  align-items: center;
}

.eyebrow {
  color: #9b5de5;
  font-weight: 900;
  letter-spacing: 2px;
  text-transform: uppercase;
}

h1 {
  max-width: 760px;
  margin: 0;
  font-size: clamp(60px, 10vw, 120px);
  line-height: 0.9;
  letter-spacing: -6px;
  color: #202020;
}

.hero-card {
  width: 320px;
  height: 320px;
  border-radius: 32px;
  overflow: hidden;
  justify-self: end;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.hero-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content {
  max-width: 1200px;
  margin: 0 auto;
}

.search-wrapper {
  margin-bottom: 30px;
}

.search-input {
  width: 100%;
  box-sizing: border-box;
  padding: 18px 22px;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  background: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  outline: none;
}

.loading {
  display: flex;
  justify-content: center;
  padding: 80px;
}

.empty-state {
  text-align: center;
  padding: 80px;
  font-size: 20px;
  font-weight: 700;
  color: #666;
}

.breed-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 22px;
}

.breed-card {
  background: #ffffff;
  border-radius: 26px;
  padding: 26px;
  cursor: pointer;
  color: inherit;
  text-decoration: none;
  box-shadow: 0 14px 35px rgba(50, 20, 80, 0.1);
  transition: 0.25s ease;
}

.search-input:focus-visible,
.breed-card:focus-visible {
  outline: 3px solid #6f329d;
  outline-offset: 3px;
}

.breed-card:hover {
  transform: translateY(-8px) scale(1.02);
  background: #4b236e;
  color: white;
}

.circle {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: #fff0c8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  margin-bottom: 24px;
}

.breed-card h2 {
  text-transform: capitalize;
  margin: 0;
  font-size: 26px;
}

.breed-card p {
  margin-bottom: 0;
  opacity: 0.7;
  font-weight: 700;
}

@media (max-width: 800px) {
  .hero-content {
    grid-template-columns: 1fr;
  }

  .hero-card {
    width: 100%;
    justify-self: stretch;
  }
}
</style>