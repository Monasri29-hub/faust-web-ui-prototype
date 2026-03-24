const audioContext = new (window.AudioContext || window.webkitAudioContext)();

let node, analyser;

async function start() {
  await audioContext.resume();

  await audioContext.audioWorklet.addModule("processor.js");

  node = new AudioWorkletNode(audioContext, "faust-processor");

  analyser = audioContext.createAnalyser();
  analyser.fftSize = 256;

  node.connect(analyser);
  analyser.connect(audioContext.destination);

  setupVisualizer();

  const res = await fetch("ui.json");
  const config = await res.json();

  generateUI(config.ui);
}

function generateUI(groups) {
  const container = document.getElementById("ui-container");
  container.innerHTML = "";

  groups.forEach(group => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "group";

    const title = document.createElement("h3");
    title.innerText = group.label;
    groupDiv.appendChild(title);

    group.controls.forEach(control => {
      const controlDiv = document.createElement("div");
      controlDiv.className = "control";

      const label = document.createElement("p");
      label.innerText = control.label;

      const valueText = document.createElement("span");
      valueText.innerText = control.init;

      controlDiv.appendChild(label);
      controlDiv.appendChild(valueText);

      if (control.type === "slider") {
        const input = document.createElement("input");
        input.type = "range";
        input.min = control.min;
        input.max = control.max;
        input.value = control.init;
        if (control.step) input.step = control.step;

        input.oninput = () => {
          valueText.innerText = input.value;

          node.port.postMessage({
            type: "param",
            name: control.param,
            value: parseFloat(input.value)
          });
        };

        controlDiv.appendChild(input);
      }

      if (control.type === "knob") {
        const knobContainer = document.createElement("div");
        knobContainer.className = "knob-container";

        const knob = document.createElement("div");
        knob.className = "knob-visual";

        const indicator = document.createElement("div");
        indicator.className = "knob-indicator";

        knob.appendChild(indicator);
        knobContainer.appendChild(knob);

        let value = control.init;
        updateKnob(value, control, indicator);

        knob.onmousedown = () => {
          document.onmousemove = (e) => {
            value += e.movementY * -1;
            value = Math.max(control.min, Math.min(control.max, value));

            updateKnob(value, control, indicator);
            valueText.innerText = Math.round(value);

            node.port.postMessage({
              type: "param",
              name: control.param,
              value: value
            });
          };

          document.onmouseup = () => {
            document.onmousemove = null;
          };
        };

        controlDiv.appendChild(knobContainer);
      }

      groupDiv.appendChild(controlDiv);
    });

    container.appendChild(groupDiv);
  });
}

function updateKnob(value, control, indicator) {
  const percent = (value - control.min) / (control.max - control.min);
  const angle = percent * 270 - 135;
  indicator.style.transform = `rotate(${angle}deg)`;
}

function setupVisualizer() {
  const canvas = document.getElementById("visualizer");
  const ctx = canvas.getContext("2d");

  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);

  function draw() {
    requestAnimationFrame(draw);

    analyser.getByteFrequencyData(dataArray);

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const barWidth = canvas.width / bufferLength;

    for (let i = 0; i < bufferLength; i++) {
      const barHeight = dataArray[i] / 2;

      ctx.fillStyle = "lime";
      ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth, barHeight);
    }
  }

  draw();
}
