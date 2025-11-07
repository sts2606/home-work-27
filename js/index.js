const sliderItems = document.querySelectorAll('.slider-item');
const pausePLayButton = document.getElementById('pause-play-button');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const indicatorItems = document.querySelectorAll('.indicator-item');
const indicator = document.querySelector('.indicator');

let activeItem = 0;
let isSliderMoving = true;
let initialX = null;
let initialY = null;
let mousePressed = false;
let startX = 0;
let timerId = createAutoSlider();

function toggleActive() {
  sliderItems[activeItem].classList.toggle('active');
  indicatorItems[activeItem].classList.toggle('active');
}

function createAutoSlider() {
  return setInterval(changeActiveItemAuto, 2000);
}

function changeActiveItemAuto() {
  toggleActive();
  activeItem = activeItem === sliderItems.length - 1 ? 0 : activeItem + 1;
  toggleActive();
}

function onPrevButtonClick() {
  changeActiveItemManually(
    activeItem ? activeItem - 1 : sliderItems.length - 1
  );
}

function onNextButtonClick() {
  changeActiveItemManually(
    activeItem < sliderItems.length - 1 ? activeItem + 1 : 0
  );
}

function onPausePlayClick() {
  setPause();
}

function setPause() {
  if (isSliderMoving) {
    pausePLayButton.innerText = 'Play [Spase]';
    console.log(timerId);
    clearInterval(timerId);
    isSliderMoving = false;
  } else {
    pausePLayButton.innerText = 'Pause [Spase]';
    timerId = createAutoSlider();
    isSliderMoving = true;
  }
}

function createAutoSliderForChange() {
  timerId = createAutoSlider();
}

function changeActiveItemManually(newActiveItem) {
  let i = 0;
  while (i <= timerId) {
    clearInterval(i);
    i++;
  }

  toggleActive();
  activeItem = newActiveItem;
  toggleActive();

  if (isSliderMoving) {
    setTimeout(() => createAutoSliderForChange(), 3000);
  }
}

function onClickIndicator(event) {
  let target = event.target;
  if (target.tagName != 'SPAN') {
    event.stopPropagation();
    return;
  }
  let numIndicator = 0;
  indicatorItems.forEach((indicatorItem) => {
    if (indicatorItem === target) {
      changeActiveItemManually(numIndicator);
      return;
    }
    numIndicator++;
  });
  event.stopPropagation();
}

function onKeyDown(event) {
  if (event.code === 'ArrowRight') {
    changeActiveItemManually(
      activeItem < sliderItems.length - 1 ? activeItem + 1 : 0
    );
  }

  if (event.code === 'ArrowLeft') {
    changeActiveItemManually(
      activeItem ? activeItem - 1 : sliderItems.length - 1
    );
  }

  if (event.code === 'Space') {
    setPause();
  }
}

function handleTouchStart(event) {
  const firstTouch = event.touches[0];
  initialX = firstTouch.clientX;
  initialY = firstTouch.clientY;
}

function handleTouchMove(event) {
  if (initialX === null) {
    return;
  }

  if (initialY === null) {
    return;
  }

  const currentX = event.touches[0].clientX;
  const currentY = event.touches[0].clientY;

  const diffX = initialX - currentX;
  const diffY = initialY - currentY;

  if (Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0) {
      changeActiveItemManually(
        activeItem ? activeItem - 1 : sliderItems.length - 1
      );
    } else {
      changeActiveItemManually(
        activeItem < sliderItems.length - 1 ? activeItem + 1 : 0
      );
    }
  }

  initialX = null;
  initialY = null;
}

function onMouseDown(event) {
  mousePressed = true;
  startX = event.clientX;
}

function onMouseMove(event) {
  if (!mousePressed) return;

  const deltaX = event.clientX - startX;
  if (deltaX > 0) {
    changeActiveItemManually(
      activeItem < sliderItems.length - 1 ? activeItem + 1 : 0
    );
  } else {
    changeActiveItemManually(
      activeItem ? activeItem - 1 : sliderItems.length - 1
    );
  }
  mousePressed = false;
}

function onMouseUp(event) {
  mousePressed = false;
}

pausePLayButton.addEventListener('click', onPausePlayClick);
prevButton.addEventListener('click', onPrevButtonClick);
nextButton.addEventListener('click', onNextButtonClick);
indicator.addEventListener('click', onClickIndicator);
document.addEventListener('keydown', onKeyDown);
document.addEventListener('touchstart', handleTouchStart, true);
document.addEventListener('touchmove', handleTouchMove, true);
document.addEventListener('mousedown', onMouseDown);
document.addEventListener('mousemove', onMouseMove);
document.addEventListener('mouseup', onMouseUp);
