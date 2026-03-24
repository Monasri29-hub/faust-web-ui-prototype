class FaustProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.frequency = 440;
    this.gain = 0.5;
    this.phase = 0;

    this.port.onmessage = (event) => {
      const d = event.data;
      if (d.type === "param") {
        if (d.name === "frequency") this.frequency = d.value;
        if (d.name === "gain") this.gain = d.value;
      }
    };
  }

  process(inputs, outputs) {
    const output = outputs[0];

    for (let channel = 0; channel < output.length; channel++) {
      const out = output[channel];

      for (let i = 0; i < out.length; i++) {
        this.phase += (2 * Math.PI * this.frequency) / sampleRate;

        out[i] = Math.sin(this.phase) * this.gain;

        if (this.phase > 2 * Math.PI) this.phase -= 2 * Math.PI;
      }
    }

    return true;
  }
}

registerProcessor("faust-processor", FaustProcessor);