import { env, pipeline } from '@huggingface/transformers';

export const modelId = 'Xenova/all-MiniLM-L6-v2';
let encoderPromise;

if (import.meta.env.VITE_SEMANTIC_OFFLINE === '1') {
  env.allowLocalModels = true;
  env.allowRemoteModels = false;
  env.localModelPath = '/models/';
  env.backends.onnx.wasm.wasmPaths = '/runtime/';
}

export async function embed(texts) {
  encoderPromise ??= pipeline('feature-extraction', modelId, { dtype: 'q8', revision: '751bff37182d3f1213fa05d7196b954e230abad9' })
    .catch(error => { encoderPromise = undefined; throw error; });
  const encoder = await encoderPromise;
  const output = await encoder(texts, { pooling: 'mean', normalize: true });
  return output.tolist();
}
