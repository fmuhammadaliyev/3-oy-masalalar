btn.onclick = () => {
  document.body.classList.toggle("dark");
};

window.onmousemove = ({ clientY, clientX }) => {
  flash.style.cssText = `
  top:${clientY - 125}px;
  left:${clientX - 125}px
  `;
};
