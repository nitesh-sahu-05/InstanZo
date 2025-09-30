import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import '../../styles/home.css'

const Home = () => {
  const [videos, setVideos] = useState([])
  const [pendingLikes, setPendingLikes] = useState(new Set())
  const [pendingSaves, setPendingSaves] = useState(new Set())
  const containerRef = useRef(null)
  const videoRefs = useRef([])

  useEffect(() => {
    axios.get('http://localhost:3000/api/food', { withCredentials: true })
      .then(response => setVideos(response.data.foodItem || []))
      .catch(err => console.error('Failed to load videos', err))
  }, [])

  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, videos.length)

    const options = { root: containerRef.current, threshold: [0.5, 0.75, 0.9] }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = Number(entry.target.dataset.index)
        const vid = videoRefs.current[index]
        if (!vid) return

        if (entry.intersectionRatio >= 0.75) {
          const p = vid.play()
          if (p && p.catch) p.catch(() => {})
        } else {
          vid.pause()
        }
      })
    }, options)

    const sections = containerRef.current?.querySelectorAll('.reel') || []
    sections.forEach((s) => observer.observe(s))

    return () => observer.disconnect()
  }, [videos])

  const setPending = (setter, setObj, id, add) => {
    const copy = new Set(setObj)
    if (add) copy.add(id)
    else copy.delete(id)
    setter(copy)
  }

  const likeVideo = async (e, item, idx) => {
    e?.stopPropagation()
    e?.preventDefault()
    const id = item._id || item.id || idx
    if (pendingLikes.has(id)) return

    // optimistic update
    setVideos(prev => prev.map((v, i) => {
      if (i !== idx) return v
      const liked = !v.liked
      const likesCount = (v.likesCount ?? v.likes ?? 0) + (liked ? 1 : -1)
      return { ...v, liked, likesCount: Math.max(0, likesCount) }
    }))

    setPending(setPendingLikes, pendingLikes, id, true)

    try {
      const res = await axios.post('http://localhost:3000/api/food/like', { foodId: item._id }, { withCredentials: true })
      // if API returns current state, sync with it
      if (res?.data) {
        setVideos(prev => prev.map((v, i) => i === idx ? { ...v, liked: !!res.data.like, likesCount: res.data.likesCount ?? v.likesCount } : v))
      }
    } catch (err) {
      console.error('like error', err.response ?? err)
      // revert optimistic change on error
      setVideos(prev => prev.map((v, i) => {
        if (i !== idx) return v
        const liked = !v.liked // revert the optimistic flip
        const likesCount = (v.likesCount ?? v.likes ?? 0) + (liked ? 1 : -1)
        return { ...v, liked, likesCount: Math.max(0, likesCount) }
      }))
    } finally {
      setPending(setPendingLikes, pendingLikes, id, false)
    }
  }

  const saveVideo = async (e, item, idx) => {
    e?.stopPropagation()
    e?.preventDefault()
    const id = item._id || item.id || idx
    if (pendingSaves.has(id)) return

    // optimistic update
    setVideos(prev => prev.map((v, i) => i === idx ? { ...v, saved: !v.saved } : v))
    setPending(setPendingSaves, pendingSaves, id, true)

    try {
      const res = await axios.post('http://localhost:3000/api/food/save', { foodId: item._id }, { withCredentials: true })
      if (res?.data) {
        setVideos(prev => prev.map((v, i) => i === idx ? { ...v, saved: !!res.data.save } : v))
      }
    } catch (err) {
      console.error('save error', err.response ?? err)
      // revert optimistic
      setVideos(prev => prev.map((v, i) => i === idx ? { ...v, saved: !v.saved } : v))
    } finally {
      setPending(setPendingSaves, pendingSaves, id, false)
    }
  }

  const orderNow = (item) => {
    const url = item.storeUrl || item.storeLink || `/food-partner/${item.partnerId || item._id}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div ref={containerRef} className="reels-container" aria-label="Video reels">
      {videos.length === 0 && <div className="reels-empty">No videos available.</div>}

      {videos.map((v, i) => (
        <section className="reel" key={v._id || i} data-index={i}>
          <video
            ref={(el) => (videoRefs.current[i] = el)}
            className="reel-video"
            src={v.videoUrl || v.src}
            muted
            playsInline
            preload="metadata"
            loop
            controls={false}
          />

          <div className="reel-top-gradient" aria-hidden />

          <div className="reel-overlay">
            <div className="reel-desc">{v.description || v.title || 'Delicious item'}</div>
            <a className="btn visit" href={v.storeUrl || '#'} target="_blank" rel="noreferrer">Visit store</a>
          </div>

          <div className="reel-actions" role="group" aria-label="Video actions">
            <button
              type="button"
              className={`action-btn like ${v.liked ? 'active' : ''}`}
              onClick={(e) => likeVideo(e, v, i)}
              title="Like"
              aria-pressed={!!v.liked}
              disabled={pendingLikes.has(v._id || v.id || i)}
            >
              <span className="icon">❤️</span>
              <span className="action-count">{v.likesCount ?? v.likes ?? 0}</span>
            </button>

            <button
              type="button"
              className={`action-btn save ${v.saved ? 'active' : ''}`}
              onClick={(e) => saveVideo(e, v, i)}
              title="Save"
              aria-pressed={!!v.saved}
              disabled={pendingSaves.has(v._id || v.id || i)}
            >
              <span className="icon">🔖</span>
            </button>

            <button
              type="button"
              className="action-btn order"
              onClick={(e) => { e.stopPropagation(); orderNow(v) }}
              title="Order now"
            >
              <span className="icon">🛒</span>
              <span className="action-label">Order</span>
            </button>
          </div>
        </section>
      ))}
    </div>
  )
}

export default Home