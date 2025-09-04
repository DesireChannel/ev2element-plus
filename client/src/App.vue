<template>
  <div class="min-h-screen py-12 px-4">
    <div class="max-w-md mx-auto">
      <h1 class="text-3xl font-bold text-center text-gray-800 mb-2">天气查询应用</h1>
      <p class="text-center text-gray-600 mb-6">当前使用: {{ useAxios ? 'Axios' : 'Fetch' }}</p>
      
      <el-card class="box-card mb-6">
        <template #header>
          <div class="card-header flex justify-between items-center">
            <span class="text-lg font-semibold">搜索城市</span>
            <el-switch
              :modelValue="useAxios"
              active-text="Axios"
              inactive-text="Fetch"
              @change="toggleApiMethod"
            />
          </div>
        </template>
        
        <div class="flex mb-4">
          <el-autocomplete
            v-model="city"
            :fetch-suggestions="querySearch"
            placeholder="输入城市名称或从列表选择"
            :trigger-on-focus="false"
            @select="handleSelect"
            @keyup.enter="getWeather"
            :disabled="loading"
            class="flex-grow"
          >
            <template #default="{ item }">
              <div class="suggestion-item">
                <i class="el-icon-location-information"></i>
                <span class="ml-2">{{ item.value }}</span>
              </div>
            </template>
          </el-autocomplete>
          <el-button 
            type="primary" 
            class="ml-2" 
            :loading="loading"
            @click="getWeather"
          >
            查询
          </el-button>
        </div>

        <!-- 热门城市快速选择 -->
        <div class="popular-cities">
          <span class="text-sm text-gray-500 mr-2">热门城市:</span>
          <el-tag 
            v-for="popularCity in popularCities" 
            :key="popularCity"
            type="info"
            class="city-tag"
            @click="selectPopularCity(popularCity)"
          >
            {{ popularCity }}
          </el-tag>
        </div>
        
        <el-alert
          v-if="error"
          :title="error"
          type="error"
          show-icon
          class="mt-4"
        />
      </el-card>
      
      <WeatherCard v-if="weatherData" :weather="weatherData" />
      
      <el-card v-if="searchHistory.length > 0" class="box-card mt-6">
        <template #header>
          <div class="flex justify-between items-center">
            <span class="text-lg font-semibold">搜索历史</span>
            <el-button type="danger" size="small" @click="clearHistory">清空历史</el-button>
          </div>
        </template>
        
        <div class="space-y-3">
          <div 
            v-for="item in searchHistory" 
            :key="item.id"
            class="flex items-center justify-between p-3 bg-gray-100 rounded cursor-pointer hover:bg-gray-200 transition"
            @click="selectHistory(item)"
          >
            <div class="flex items-center">
              <img :src="`https://openweathermap.org/img/wn/${item.icon}.png`" :alt="item.city" class="w-8 h-8 mr-2">
              <span>{{ item.city }}, {{ item.country }}</span>
            </div>
            <div class="text-lg font-semibold">{{ item.temp }}°C</div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useWeatherStore } from './stores/weather'
import WeatherCard from './components/WeatherCard.vue'

const city = ref('')
const weatherStore = useWeatherStore()

// 定义热门城市列表
const popularCities = ref(['北京', '上海', '广州', '深圳', '杭州', '南京', '武汉', '成都', '重庆', '西安'])

// 定义城市建议列表
const cities = ref([
  { value: '北京' },
  { value: '上海' },
  { value: '广州' },
  { value: '深圳' },
  { value: '杭州' },
  { value: '南京' },
  { value: '武汉' },
  { value: '成都' },
  { value: '重庆' },
  { value: '西安' },
  { value: '苏州' },
  { value: '厦门' },
  { value: '青岛' },
  { value: '天津' },
  { value: '长沙' },
  { value: '宁波' },
  { value: '福州' },
  { value: '济南' },
  { value: '大连' },
  { value: '沈阳' }
])

const weatherData = computed(() => weatherStore.weatherData)
const loading = computed(() => weatherStore.loading)
const error = computed(() => weatherStore.error)
const searchHistory = computed(() => weatherStore.searchHistory)
const useAxios = computed({
  get: () => weatherStore.useAxios,
  set: (value) => { weatherStore.useAxios = value }
})

// 搜索建议查询
const querySearch = (queryString, cb) => {
  const results = queryString
    ? cities.value.filter(city => 
        city.value.toLowerCase().includes(queryString.toLowerCase()))
    : cities.value
  cb(results)
}

// 处理选择建议项
const handleSelect = (item) => {
  city.value = item.value
  getWeather()
}

// 选择热门城市
const selectPopularCity = (popularCity) => {
  city.value = popularCity
  getWeather()
}

const getWeather = () => {
  if (city.value.trim()) {
    weatherStore.getWeather(city.value.trim())
  }
}

const selectHistory = (item) => {
  city.value = item.city
  weatherStore.getWeather(item.city)
}

const clearHistory = () => {
  weatherStore.clearHistory()
}

const toggleApiMethod = () => {
  console.log(`正在切换/1${weatherStore.useAxios}`)
  weatherStore.toggleApiMethod()
  console.log(`正在切换/2${weatherStore.useAxios}`)
}
</script>

<style scoped>
.box-card {
  border-radius: 12px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.suggestion-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
}

.suggestion-item:hover {
  background-color: #f5f7fa;
}

.popular-cities {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.city-tag {
  cursor: pointer;
  transition: all 0.3s;
}

.city-tag:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid rgb(0, 179, 255);
}
</style>