(() => {
  const designs = [
    ['llm1','Tank level monitor','3D view','Blue controller PCB with a printed antenna and two small sensor boards.'],
    ['llm','Tank level monitor','PCB layout','Red copper areas and component footprints around the curved monitor board outline.'],
    ['mmwave1','mmWave radar module','3D view · Front','Radar PCB with a central chip footprint, two headers and four mounting holes.'],
    ['mmwave2','mmWave radar module','3D view · Back','Back of the radar module with labeled SPI, reset and interrupt connections.'],
    ['programmer','Programmer','PCB layout','Compact programming board layout showing a USB connector, switches and pin header.'],
    ['sensor1','Sensor breakout','3D view','Four-pin sensor breakout with an LGA14 package and nearby passive components.'],
    ['flasher1','Firmware flasher','3D view · Front','Flasher PCB with an antenna, USB ports and power switch.'],
    ['flasher','Firmware flasher','PCB layout','Flasher board routing, copper areas and charging circuit footprints.'],
    ['flasher2','Firmware flasher','3D view · Back','Rear of the flasher board showing two 18650 battery footprints and polarity marks.']
  ]
  const find = s => document.querySelector(s)
  const region = find('#hardware'), viewport = find('.board-window')
  const row = find('.board-row'), viewer = find('#viewer')
  const progress = find('.board-progress')
  const albums = Object.values(projectPhotos)
  const pictures = []
  // Alternate projects in the slideshow to show different builds in the same row.
  for (let n=0; n<Math.max(...albums.map(a=>a.length)); n++) {
    for (const album of albums) if (album[n]) pictures.push(album[n])
  }
  const switches = Array.from(region.querySelectorAll('.gallery-switch button'))
  let boards, slides, total, viewing
  const wrap = n => (n % total + total) % total
  const motionOff = () => document.documentElement.classList.contains('motion-off')
  switches[0].querySelector('span').textContent = pictures.length
  switches[1].querySelector('span').textContent = designs.length
  const src = (items,i) => items===designs ? 'boards/'+items[i][0]+'.webp' : photoPath(items[i][0])
  const detail = find('#detail')
  let first = 0, viewed = 0, visible = 3, stride = 0
  let frame, timer, lastTime, transition, held = false, onScreen = false
  let position = 0, highlight = -1
  function selectCollection(items) {
    stopFrame()
    held = false
    transition = null
    highlight = -1
    position = first = 0
    boards = items
    total = boards.length
    for (const [i,button] of switches.entries()) button.setAttribute('aria-pressed', String((i===0) === (items===pictures)))
    row.classList.toggle('photo-row',items===pictures)
    row.replaceChildren()
    progress.replaceChildren()
    slides = boards.map(createSlide)
    measure()
    find('.board-status').textContent = items===pictures ? 'Showing project photos' : 'Showing EasyEDA designs'
    schedule()
  }
  switches[0].onclick = () => selectCollection(pictures)
  switches[1].onclick = () => selectCollection(designs)
  function createSlide([, title, kind, alt, position], i) {
    const slide = document.createElement('button')
    slide.type = 'button'
    slide.className = 'board-slide'
    slide.setAttribute('aria-haspopup','dialog')
    slide.setAttribute('aria-label',title + ', ' + kind + ', image ' + (i+1) + ' of ' + total)
    slide.innerHTML = '<img draggable="false"><span class="board-caption"><span><strong></strong><small></small></span><svg aria-hidden="true"><use href="#expandIcon"/></svg></span>'
    const image = slide.querySelector('img')
    image.src = src(boards,i)
    if(position) image.style.objectPosition = '50% '+position+'%'
    image.alt = alt
    if (kind === 'PCB layout') image.classList.add('layout')
    slide.querySelector('strong').textContent = title
    slide.querySelector('small').textContent = kind
    slide.onclick = () => openViewer(boards,i)
    progress.append(document.createElement('i'))
    row.append(slide)
    return slide
  }

  // Measure in cards so resizing keeps the current image in place.
  function measure(){
    visible = Number(getComputedStyle(viewport).getPropertyValue('--visible'))
    stride = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap)
    highlight = -1
    draw()
  }
  function draw(){
    // Only move an element across the seam once it has left the viewport.
    const left = Math.floor(position)
    while(first < left){row.append(row.firstElementChild);first++}
    while(first > left){row.prepend(row.lastElementChild);first--}
    row.style.transform = 'translate3d('+((first-position)*stride)+'px,0,0)'
    const current = wrap(Math.round(position))
    if(current === highlight) return
    highlight = current
    slides.forEach((slide,i)=>{
      const active = wrap(i-current)<visible
      slide.tabIndex = active ? 0 : -1
      progress.children[i].classList.toggle('in-view',active)
    })
  }
  function step(dir){
    const target = (transition?.target ?? Math.round(position)) + dir
    if(motionOff() || row.contains(document.activeElement)){
      transition = null
      position = target
      draw()
      if(row.contains(document.activeElement)) slides[wrap(target)].focus({preventScroll:true})
    } else {
      transition = {start:position,target,elapsed:0}
    }
    const i = wrap(target)
    find('.board-status').textContent = boards[i][1]+', '+boards[i][2]+', '+(i+1)+' of '+total
    schedule()
  }
  function stopFrame(){
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    lastTime = null
  }
  function running(){
    return onScreen && !held && !viewer.open && !detail.open && !document.hidden
  }
  function tick(now){
    if(!running()) return
    const dt = lastTime === null ? 0 : Math.min(64,now-lastTime)
    lastTime = now
    if(transition){
      transition.elapsed += dt
      const t = Math.min(1,transition.elapsed/410)
      position = transition.start + (transition.target-transition.start)*t*t*(3-2*t)
      if(t===1) transition = null
    } else {
      position += dt/8500
    }
    draw()
    frame = requestAnimationFrame(tick)
  }
  function schedule(){
    stopFrame()
    if(!running()) return
    if(motionOff()){
      // Keep images cycling without animated movement for reduced motion.
      position = transition?.target ?? Math.round(position)
      transition = null
      draw()
      timer = setTimeout(()=>{position++; schedule()},5000)
    } else frame = requestAnimationFrame(tick)
  }
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  new ResizeObserver(measure).observe(viewport)
  new IntersectionObserver(([entry])=>{
    onScreen = entry.isIntersecting
    schedule()
  }).observe(viewport)
  document.addEventListener('visibilitychange',schedule)
  selectCollection(pictures)
  detail.addEventListener('close',schedule)
  document.addEventListener('click',e=>{
    const button = e.target.closest('[data-album]')
    if(button) openViewer(projectPhotos[button.dataset.album],0)
  })
  function openViewer(items,i) {
    stopFrame()
    viewing = items
    for (const b of viewer.querySelectorAll('[data-step],#viewer-count')) b.hidden = items.length===1
    renderImage(i)
    viewer.showModal()
  }
  function renderImage(i){
    viewed = (i+viewing.length) % viewing.length
    const [,title,kind,alt] = viewing[viewed]
    const img = viewer.querySelector('img')
    img.src = src(viewing,viewed)
    viewer.classList.toggle("photo-view",viewing!==designs)
    img.alt = alt
    find('#viewer-title').textContent = title
    find('#viewer-type').textContent = kind
    find('#viewer-count').textContent = (viewed+1) + ' / ' + viewing.length
    find('#original').href = src(viewing,viewed)
  }
  find('#viewer-close').onclick = () => viewer.close()
  viewer.onclick = e => {if(e.target === viewer) viewer.close()}
  viewer.onclose = schedule
  for(const area of [region,viewer]){
    const change = dir => area === viewer ? renderImage(viewed+dir) : step(dir)
    area.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>change(Number(b.dataset.step)))
    area.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        change(e.key==='ArrowRight'?1:-1)
      }
    })
    const surface = area === viewer ? find('.viewer-image') : viewport
    let start, lastSwipe = -Infinity
    surface.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0) return
      start=[e.clientX,e.clientY]
      if(area===region){held=true;stopFrame()}
      e.target.setPointerCapture(e.pointerId)
    })
    function release(){
      start=null
      if(area===region) held=false
      schedule()
    }
    surface.addEventListener('pointercancel',release)
    surface.addEventListener('lostpointercapture',()=>{if(start) release()})
    surface.addEventListener('pointerup',e=>{
      if(!start) return
      const dx = e.clientX-start[0], dy = e.clientY-start[1]
      release()
      if(Math.abs(dx)>38 && Math.abs(dx)>1.4*Math.abs(dy)){
        lastSwipe=performance.now()
        change(dx<0?1:-1)
      }
    })
    surface.addEventListener('click',e=>{
      if (e.detail && performance.now()-lastSwipe<350) {e.stopPropagation();e.preventDefault()}
    },true)
  }
})()
