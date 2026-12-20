// The standalone shell is the shared tool shell: the tool's name as brand and page heading, the wallet control in the header,
// the documentation links and the copyright in the footer.
import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

// The shared wallet account, as a ref the tests can set.
const { account } = await vi.hoisted(async () => ({ account: (await import('vue')).ref<{ address: string } | null>(null) }))
vi.mock('../src/wallet.js', () => ({ useWallet: () => ({ account, disconnect: vi.fn() }) }))
vi.mock('../src/components/AccessGateView.vue', () => ({ default: { template: '<p class="view">view</p>' } }))
vi.mock('@meddleware/wallet-adapter', () => ({ WalletModal: { template: '<button class="wallet">Connect wallet</button>' } }))
// A network with a recorded deployment, as the client's generated record states it.
const ID = '0x' + 'cd'.repeat(32)
vi.mock('../src/config.js', () => ({
  explorerNetwork: { value: 'testnet' },
  network: { value: 'testnet' },
  deployed: { value: true },
  requireDeployment: () => ({ originalId: ID, publishedAt: ID, generation: 1, version: 3, toolchain: '1.85.2' }),
}))

import App from '../src/App.vue'

// The shell around the view: heading, wallet control, footer links and brand mark.
describe('App', () => {
  it('is the tool shell around the view', () => {
    const w = mount(App)
    expect(w.find('h1').text()).toBe('Access Gate')
    expect(w.find('.view').exists()).toBe(true)
    expect(w.find('header .wallet').exists()).toBe(true)
    const hrefs = w.findAll('footer a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://docs.meddleware.co.uk/blockchain/sui/access-gate/')
    expect(hrefs).toContain('https://meddleware.dev/sui/access-gate/')
    expect(w.find('footer').text()).toContain('Meddleware')
  })

  it('shows the company mark beside the tool name in the header, as decoration', () => {
    const mark = mount(App).find('header svg.mw-brand-mark')
    expect(mark.exists()).toBe(true)
    expect(mark.attributes('aria-hidden')).toBe('true')
    expect(mark.find('path').attributes('fill')).toBe('currentColor')
  })

  it('shows the connected address and a way to disconnect in the header', () => {
    account.value = { address: '0x' + 'ab'.repeat(32) }
    const w = mount(App)
    expect(w.find('header .wallet').exists()).toBe(false)
    expect(w.find('header').text()).toContain('Disconnect')
    account.value = null
  })

  // The footer says which app version, network and on-chain package the person is using.
  it('shows the app version, the network and the on-chain generation in the footer', () => {
    const text = mount(App).find('footer').text()
    expect(text).toContain('testnet')
    expect(text).toContain('1 (version 3, built with Sui 1.85.2)')
    expect(text).toMatch(/Version\s*\S+/)
  })
})
