import { useCallback, useEffect, useRef } from 'react'
import houseAudio from './house-audio.json'

// loopStart / loopEnd（秒）：文件首尾各多留了一小段延续内容，只循环中间部分，
// 避开压缩编码在文件两端补的静音。不填则整段循环。
const {
  src,
  volume = 0.4,
  fadeSeconds = 1,
  loopStart = 0,
  loopEnd = 0
} = houseAudio.fireplace || {}

// 用 Web Audio 而不是 <audio>：iOS 不允许脚本改 <audio> 音量，无法淡入淡出。
// 代价是音频所在域名必须允许跨域读取（R2 桶需配置 CORS）。
const createFireSound = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null

  const context = new AudioContext()
  const gain = context.createGain()
  gain.gain.value = 0
  gain.connect(context.destination)

  let wanted = false
  let source = null
  let stopTimer = 0
  let loading = null

  const load = () => {
    loading ||= fetch(src)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.arrayBuffer()
      })
      .then(
        data =>
          new Promise((resolve, reject) => {
            context.decodeAudioData(data, resolve, reject)
          })
      )
      .catch(error => {
        loading = null // 下次点火时重试
        throw error
      })
    return loading
  }

  const fadeTo = value => {
    const now = context.currentTime
    gain.gain.cancelScheduledValues(now)
    gain.gain.setValueAtTime(gain.gain.value, now)
    gain.gain.linearRampToValueAtTime(value, now + fadeSeconds)
  }

  return {
    // 必须在点击事件里同步调用，浏览器才允许出声
    play() {
      wanted = true
      clearTimeout(stopTimer)
      context.resume().catch(() => {})
      load()
        .then(buffer => {
          if (!wanted) return
          if (!source) {
            source = context.createBufferSource()
            source.buffer = buffer
            source.loop = true
            source.loopStart = loopStart
            source.loopEnd = loopEnd
            source.connect(gain)
            source.start(0, loopStart)
          }
          fadeTo(volume)
        })
        .catch(error => {
          console.warn('[dantawow] 火焰声加载失败：', error)
        })
    },
    stop() {
      wanted = false
      clearTimeout(stopTimer)
      fadeTo(0)
      stopTimer = setTimeout(() => {
        source?.stop()
        source?.disconnect()
        source = null
        context.suspend().catch(() => {})
      }, fadeSeconds * 1000 + 50)
    },
    // 切到后台或锁屏时静音，回来后接着响
    setHidden(hidden) {
      if (!wanted) return
      const change = hidden ? context.suspend() : context.resume()
      change.catch(() => {})
    },
    dispose() {
      wanted = false
      clearTimeout(stopTimer)
      context.close().catch(() => {})
    }
  }
}

export const useFireSound = () => {
  const soundRef = useRef(null)

  useEffect(() => {
    const handleVisibility = () => soundRef.current?.setHidden(document.hidden)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      soundRef.current?.dispose()
      soundRef.current = null
    }
  }, [])

  return useCallback(isLit => {
    if (!src) return
    if (!isLit) {
      soundRef.current?.stop()
      return
    }
    soundRef.current ||= createFireSound()
    soundRef.current?.play()
  }, [])
}
