import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useWeatherStore = defineStore('weather', () => {
  const weatherData = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const searchHistory = ref([])
  const useAxios = ref(true) // 默认使用axios

  // 生成模拟天气数据
  const generateMockWeatherData = (city) => {
    const weatherConditions = [
      { main: 'Clear', description: '晴天', icon: '01d' },
      { main: 'Clouds', description: '多云', icon: '02d' },
      { main: 'Rain', description: '小雨', icon: '10d' },
      { main: 'Snow', description: '小雪', icon: '13d' },
      { main: 'Thunderstorm', description: '雷阵雨', icon: '11d' },
      { main: 'Drizzle', description: '毛毛雨', icon: '09d' },
      { main: 'Mist', description: '薄雾', icon: '50d' }
    ]
    
    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)]
    
    // 根据季节调整温度范围（简单模拟）
    const now = new Date()
    const month = now.getMonth()
    let minTemp, maxTemp
    
    if (month >= 2 && month <= 4) { // 春季
      minTemp = 10
      maxTemp = 25
    } else if (month >= 5 && month <= 7) { // 夏季
      minTemp = 25
      maxTemp = 38
    } else if (month >= 8 && month <= 10) { // 秋季
      minTemp = 5
      maxTemp = 20
    } else { // 冬季
      minTemp = -5
      maxTemp = 10
    }
    
    const temp = Math.round(Math.random() * (maxTemp - minTemp) + minTemp)
    const feelsLike = Math.round(temp + (Math.random() * 4 - 2)) // 体感温度在±2度范围内波动
    
    return {
      id: Date.now(),
      name: city,
      sys: {
        country: 'CN'
      },
      main: {
        temp: temp,
        feels_like: feelsLike,
        humidity: Math.round(Math.random() * 50 + 30), // 30-80%
        pressure: Math.round(Math.random() * 200 + 1000) // 1000-1200 hPa
      },
      weather: [randomWeather],
      wind: {
        speed: (Math.random() * 10).toFixed(1) // 0-10 m/s
      },
      visibility: Math.round(Math.random() * 5000 + 5000) // 5-10km
    }
  }

  // 模拟API延迟
  const simulateApiDelay = () => {
    return new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))
  }

  // 使用Axios获取天气
  const getWeatherWithAxios = async (city) => {
    loading.value = true
    error.value = null
    
    try {
      // 在实际项目中，您会使用真实的API调用：
      // const response = await axios.get(`/api/weather?city=${encodeURIComponent(city)}`)
      // weatherData.value = response.data
      
      // 模拟API调用
      await simulateApiDelay()
      
      // 随机决定是否模拟错误（10%的概率）
      if (Math.random() < 0.1) {
        throw new Error('模拟API错误: 网络连接超时')
      }
      
      const mockData = generateMockWeatherData(city)
      weatherData.value = mockData
      addToSearchHistory(mockData)
    } catch (err) {
      error.value = err.response?.data?.message || err.message || '获取天气信息失败，请检查城市名称是否正确'
      console.error('Weather API error:', err)
    } finally {
      loading.value = false
    }
  }

  // 使用Fetch获取天气
  const getWeatherWithFetch = async (city) => {
    loading.value = true
    error.value = null
    
    try {
      // 在实际项目中，您会使用真实的API调用：
      // const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
      // if (!response.ok) {
      //   throw new Error('网络响应不正常')
      // }
      // const data = await response.json()
      
      // 模拟API调用
      await simulateApiDelay()
      
      // 随机决定是否模拟错误（10%的概率）
      if (Math.random() < 0.1) {
        throw new Error('模拟API错误: 城市不存在')
      }
      
      const mockData = generateMockWeatherData(city)
      weatherData.value = mockData
      addToSearchHistory(mockData)
    } catch (err) {
      error.value = err.message || '获取天气信息失败，请检查城市名称是否正确'
      console.error('Weather API error:', err)
    } finally {
      loading.value = false
    }
  }

  // 添加到搜索历史
  const addToSearchHistory = (data) => {
    // 检查是否已存在相同城市的记录
    const existingIndex = searchHistory.value.findIndex(item => 
      item.city === data.name
    )
    
    // 如果存在，先移除旧记录
    if (existingIndex !== -1) {
      searchHistory.value.splice(existingIndex, 1)
    }
    
    // 添加新记录到开头
    searchHistory.value.unshift({
      id: data.id,
      city: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      icon: data.weather[0].icon,
      timestamp: new Date()
    })
    
    // 限制历史记录数量（最多5条）
    if (searchHistory.value.length > 5) {
      searchHistory.value = searchHistory.value.slice(0, 5)
    }
  }

  // 获取天气（根据选择的方法）
  const getWeather = async (city) => {
    if (useAxios.value) {
      await getWeatherWithAxios(city)
    } else {
      await getWeatherWithFetch(city)
    }
  }

  const clearHistory = () => {
    searchHistory.value = []
  }

  const toggleApiMethod = () => {
    useAxios.value = !useAxios.value
  }

  return {
    weatherData,
    loading,
    error,
    searchHistory,
    useAxios,
    getWeather,
    clearHistory,
    toggleApiMethod
  }
})