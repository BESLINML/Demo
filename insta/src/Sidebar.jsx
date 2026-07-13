import React from 'react'   

function Sidebar() {
  return (
    <div className='m-3'>
      <div className="d-flex flex-column m-3">
      <div><img className="logo-text" src="src\assets\img1.webp" alt="" /></div>
      <div><i class="bi bi-house-door-fill"></i>Home</div>
      <div><i class="bi bi-search"></i>Search</div>
      <div><i class="bi bi-browser-safari"></i>Explore</div>
      <div><i class="bi bi-camera-reels"></i>Reels</div>
      <div><i class="bi bi-chat-fill"></i>Message</div>
      <div><i class="bi bi-bell-fill"></i>Notification</div>
      <div><i class="bi bi-cc-circle-fill"></i>Create</div>
      <div><i class="bi bi-person-fill"></i>Profile</div>
    </div>
    <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-3' >
        <div><i class="bi bi-threads"></i>Threds</div>
        <div><i class="bi bi-three-dots-vertical"></i>more</div>
    </div>
    </div>
  )
}

export default Sidebar;