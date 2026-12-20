import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'

// The configuration is mocked so the invalid-combination path can be exercised; the other seams
// (platform read, tx build, wallet) are mocked to assert that nothing reaches the wallet.
const { config, buildNewGateTx, executeTx, getPlatformConfig } = vi.hoisted(() => ({
  config: { error: null as string | null },
  buildNewGateTx: vi.fn(() => ({ kind: 'create' })),
  executeTx: vi.fn(async () => '0xdigest'),
  getPlatformConfig: vi.fn(async () => ({ minCommissionMist: 1_000_000n, freeGateFeeMist: 0n })),
}))
vi.mock('../src/config.js', async () => ({
  explorerNetwork: (await import('vue')).ref('testnet'),
  GATE_ALLOW_FREE: true,
  GATE_POLICY: { freezeRequiresUnpaused: false, lockCommissionOnFreeze: false, pauseBlocksDecryption: false, pauseBlocksAccess: true },
  get GATE_POLICY_ERROR() {
    return config.error
  },
}))
vi.mock('../src/gates.js', () => ({
  buildNewGateTx,
  executeTx,
  getPlatformConfig,
  minimumGatePriceMist: () => 10_000_000n,
  errorMessage: (e: unknown) => (e instanceof Error ? e.message : String(e)),
}))

import CreateGateForm from '../src/components/CreateGateForm.vue'

// The error text the (mocked) configuration reports for an unusable policy.
const INVALID = 'Invalid gate configuration (E_POLICY_COMBINATION): pause blocks access requires freezeRequiresUnpaused'

/** Click "Next" twice, to reach the form's last step. */
async function toLastStep(w: ReturnType<typeof mount>): Promise<void> {
  for (const label of ['Next', 'Next']) {
    await w.findAll('button').find((b) => b.text() === label)!.trigger('click')
  }
}

// Reset the policy error and the mock calls before every test.
beforeEach(() => {
  config.error = null
  buildNewGateTx.mockClear()
  executeTx.mockClear()
})

// An unusable configured policy: Create is disabled and nothing reaches the platform read, the transaction builder or the wallet.
describe('CreateGateForm with an invalid configured policy (F12)', () => {
  it('disables Create and builds nothing when the configuration is invalid', async () => {
    config.error = INVALID
    const w = mount(CreateGateForm, { props: { address: '0xabc' } })
    await flushPromises()
    await toLastStep(w)
    const create = w.findAll('button').find((b) => b.text() === 'Create gate')!
    expect(create.attributes('disabled')).toBeDefined()
    await w.find('form').trigger('submit')
    await flushPromises()
    expect(w.text()).toContain('E_POLICY_COMBINATION')
    expect(buildNewGateTx).not.toHaveBeenCalled()
    expect(executeTx).not.toHaveBeenCalled()
  })

  // A valid policy leaves Create enabled.
  it('leaves Create enabled for a valid configuration', async () => {
    const w = mount(CreateGateForm, { props: { address: '0xabc' } })
    await flushPromises()
    await toLastStep(w)
    const create = w.findAll('button').find((b) => b.text() === 'Create gate')!
    expect(create.attributes('disabled')).toBeUndefined()
  })
})

// The optional, descriptive fields start as Kopimi placeholder text and the image starts empty; whatever the person types replaces them.
describe('CreateGateForm placeholder text (Kopimi)', () => {
  // The pass's name and description start as the Kopimi placeholders, and the image starts empty.
  it('starts the pass name and description as Kopimi text and leaves the image empty', async () => {
    const w = mount(CreateGateForm, { props: { address: '0xabc' } })
    await flushPromises()
    await w.findAll('button').find((b) => b.text() === 'Next')!.trigger('click')
    const values = w.findAll('input').map((i) => (i.element as HTMLInputElement).value)
    expect(values).toContain('Kopimi Pass')
    expect(values).toContain('Admit the bearer. Copy me.')
    expect(w.find('input[type="url"]').element).toHaveProperty('value', '')
  })

  // Creating without editing sends the placeholders; editing sends the person's own text.
  it('sends the placeholder text when unedited and the typed text when edited', async () => {
    const w = mount(CreateGateForm, { props: { address: '0xabc' } })
    await flushPromises()
    await toLastStep(w)
    // Both Next clicks passed through step two, so the fields are not in the DOM now; submit as is.
    await w.find('form').trigger('submit')
    await flushPromises()
    expect(buildNewGateTx).toHaveBeenLastCalledWith(expect.objectContaining({ nftName: 'Kopimi Pass', nftDescription: 'Admit the bearer. Copy me.', nftImageUrl: '' }))
    const again = mount(CreateGateForm, { props: { address: '0xabc' } })
    await flushPromises()
    await again.findAll('button').find((b) => b.text() === 'Next')!.trigger('click')
    const name = again.findAll('input').find((i) => (i.element as HTMLInputElement).value === 'Kopimi Pass')!
    await name.setValue('Studio pass')
    await again.findAll('button').find((b) => b.text() === 'Next')!.trigger('click')
    await again.find('form').trigger('submit')
    await flushPromises()
    expect(buildNewGateTx).toHaveBeenLastCalledWith(expect.objectContaining({ nftName: 'Studio pass' }))
  })
})
