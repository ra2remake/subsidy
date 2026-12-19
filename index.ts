import type { Pack } from '@ra2remake/engine/packages/content/index.js'
export const bonus: Pack = {
  id: 'demo:subsidy',
  version: '1.0.0',
  requires: {
    'ww:map': '1.0.0',
  },
  patches: [
    {
      op: 'increment',
      path: ['settings', 'strategy', 'oreValue'],
      value: 10,
    },
  ],
}
