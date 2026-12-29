// Runs the network away from the page, so that typing and scrolling stay smooth on slow phones.
import { createModel } from './spam-model.js';

let model: ReturnType<typeof createModel>;
onmessage = ({ data }: MessageEvent) => {
  try {
    if (data.meta) model = createModel(data.meta, data.weights);
    postMessage({ result: data.meta ? null : model.classify(data.text) });
  } catch (error) {
    postMessage({ error: String(error) });
  }
};
