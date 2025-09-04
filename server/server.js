const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()
const PORT = process.env.PORT || 3000

// 使用OpenWeatherMap API，您需要替换为自己的API密钥
const API_KEY = process.env.OPENWEATHER_API_KEY || 'your_openweathermap_api_key_here'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// 中间件
app.use(cors())
app.use(express.json())

// 天气API代理端点
app.get('/api/weather', async (req, res) => {
  const { city } = req.query
  
  if (!city) {
    return res.status(400).json({ message: '城市名称不能为空' })
  }
  
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'zh_cn'
      }
    })
    
    res.json(response.data)
  } catch (error) {
    console.error('Weather API error:', error.response?.data || error.message)
    
    if (error.response?.status === 404) {
      return res.status(404).json({ message: '城市未找到，请检查名称是否正确' })
    }
    
    if (error.response?.status === 401) {
      return res.status(500).json({ message: 'API密钥无效，请检查配置' })
    }
    
    res.status(500).json({ 
      message: error.response?.data?.message || '获取天气信息时发生错误' 
    })
  }
})

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: '天气服务正常运行' })
})

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`)
  console.log(`请确保已设置正确的OPENWEATHER_API_KEY环境变量`)
})