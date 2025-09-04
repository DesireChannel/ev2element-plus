<template>
  <div v-if="weather" class="weather-card rounded-xl p-6 text-center text-white">
    <h2 class="text-2xl font-bold mb-2">{{ weather.name }}, {{ weather.sys.country }}</h2>
    <p class="text-lg opacity-80">{{ new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</p>
    
    <div class="flex items-center justify-center my-6">
      <img :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`" :alt="weather.weather[0].description" class="w-24 h-24">
      <div class="text-5xl font-bold">{{ Math.round(weather.main.temp) }}°C</div>
    </div>
    
    <p class="text-xl capitalize">{{ weather.weather[0].description }}</p>
    
    <div class="flex justify-between mt-6 pt-6 border-t border-white border-opacity-20">
      <div class="flex-1 text-center">
        <div class="text-xl font-semibold">{{ Math.round(weather.main.feels_like) }}°C</div>
        <div class="text-sm opacity-80">体感温度</div>
      </div>
      <div class="flex-1 text-center">
        <div class="text-xl font-semibold">{{ weather.main.humidity }}%</div>
        <div class="text-sm opacity-80">湿度</div>
      </div>
      <div class="flex-1 text-center">
        <div class="text-xl font-semibold">{{ weather.wind.speed }} m/s</div>
        <div class="text-sm opacity-80">风速</div>
      </div>
    </div>

    <!-- 添加更多天气信息 -->
    <div class="flex justify-between mt-4">
      <div class="flex-1 text-center">
        <div class="text-xl font-semibold">{{ weather.main.pressure }} hPa</div>
        <div class="text-sm opacity-80">气压</div>
      </div>
      <div class="flex-1 text-center">
        <div class="text-xl font-semibold">{{ weather.visibility / 1000 }} km</div>
        <div class="text-sm opacity-80">能见度</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  weather: {
    type: Object,
    default: null
  }
});
</script>

<style scoped>
.weather-card {
  background: linear-gradient(135deg, #6e8efb 0%, #a777e3 100%);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2);
}
</style>