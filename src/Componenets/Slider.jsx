import React from 'react'

const customStyle = {
    height : "50vh",
    objectFit : "cover" 
};

const Slider = () => {
  return (
<div id="carouselExampleIndicators" class="carousel slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="https://t4.ftcdn.net/jpg/03/37/92/49/360_F_337924964_fF6I0iZkv9lvoIEn71f0OsgawArIPPDu.jpg" class="d-block w-100" alt="..." 
      style={customStyle}/>
    </div>
    <div class="carousel-item">
      <img src="https://timesofindia.indiatimes.com/thumb/msid-78545007,width-1280,height-720,resizemode-4/78545007.jpg" class="d-block w-100" alt="..."
      style={customStyle} />
    </div>
    <div class="carousel-item">
      <img src="https://img.freepik.com/premium-vector/latest-news-breaking-report-announcement-megaphone-daily-newspaper-news-report-banner-icon-concept-vector-illustration_175838-3166.jpg" class="d-block w-100" alt="..." 
      style={customStyle}/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Slider
