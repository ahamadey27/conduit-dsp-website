// Keep native controls available without JavaScript and after the first play.
document.querySelectorAll('.sound-design-demo').forEach(function (demo) {
  var video = demo.querySelector('video');
  var button = demo.querySelector('button');
  video.controls = false;
  button.hidden = false;

  button.addEventListener('click', function () {
    button.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(function () {
      video.controls = false;
      button.hidden = false;
      button.focus({ preventScroll: true });
    });
  });
});
