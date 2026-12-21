const lesson = document.querySelector('#lesson');
const steps = [...lesson.querySelectorAll('.lesson-step')];
const stepLinks = [...lesson.querySelectorAll('.step-list a')];
const controls = lesson.querySelector('.lesson-controls');
const back = controls.querySelector('[data-back]');
const next = controls.querySelector('[data-next]');
const progress = controls.querySelector('[data-progress]');
let current = 0;

function showStep(index, focusHeading = false) {
  current = index;
  steps.forEach((step, position) => {
    step.hidden = position !== index;
    if (position === index) {
      stepLinks[position].setAttribute('aria-current', 'step');
    } else {
      stepLinks[position].removeAttribute('aria-current');
    }
  });
  back.disabled = index === 0;
  const following = steps[index + 1];
  next.href = following ? '#' + following.id : '#practice';
  next.textContent = following ? 'Next step →' : 'Open field guide →';
  progress.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
  if (focusHeading) steps[index].querySelector('h3').focus();
}

function stepFromLocation() {
  return steps.findIndex(step => '#' + step.id === location.hash);
}

const initial = stepFromLocation();
showStep(initial < 0 ? 0 : initial);
controls.hidden = false;
if (initial >= 0) steps[initial].scrollIntoView();

window.addEventListener('hashchange', () => {
  const index = stepFromLocation();
  if (index >= 0) showStep(index, true);
  else if (location.hash === '#case' || !location.hash) showStep(0);
});

back.addEventListener('click', () => {
  if (current > 0) location.hash = steps[current - 1].id;
});
