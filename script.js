const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const tabs = document.querySelectorAll('.lab-tab');
const views = document.querySelectorAll('.lab-view');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    views.forEach((v) => v.classList.remove('active'));
    tab.classList.add('active');
    const view = document.getElementById(tab.dataset.view);
    if (view) view.classList.add('active');
  });
});

const clock = document.getElementById('labClock');
function updateClock(){
  if (!clock) return;
  const d = new Date();
  clock.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
    .map(n => String(n).padStart(2,'0')).join(':');
}
updateClock();
setInterval(updateClock, 1000);

const stream = document.getElementById('telemetryStream');
const sample = () => {
  const bus = `BUS-${String(Math.floor(Math.random()*12)+1).padStart(2,'0')}`;
  const lat = (23.82 + Math.random()*.05).toFixed(5);
  const lon = (90.31 + Math.random()*.07).toFixed(5);
  const speed = (18 + Math.random()*22).toFixed(1);
  const row = document.createElement('div');
  row.className='telemetry-row';
  row.innerHTML = `<b>${bus}</b><span>gps.lat=${lat} / lon=${lon}</span><em>${speed} km/h</em>`;
  stream.prepend(row);
  while (stream.children.length > 9) stream.lastElementChild.remove();
};
for(let i=0;i<7;i++) sample();
setInterval(sample, 1600);
