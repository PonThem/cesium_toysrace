import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PointInfoBox from '../PointInfoBox.vue'

describe('PointInfoBox', () => {
  it('sanitizes input to prevent XSS', () => {
    const maliciousInput = '<div>Safe text<script>alert("xss")</script></div>'
    const wrapper = mount(PointInfoBox, {
      props: {
        info: maliciousInput
      }
    })

    // The script tag should be completely removed by DOMPurify
    expect(wrapper.html()).not.toContain('<script>')
    expect(wrapper.html()).toContain('<div>Safe text</div>')
  })
})
