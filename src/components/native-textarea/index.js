// 原生小程序自定义组件
Component({
  properties: {
    value: {
      type: String,
      value: ''
    },
    placeholder: {
      type: String,
      value: ''
    },
    maxlength: {
      type: Number,
      value: 200
    }
  },
  methods: {
    onInput(e) {
      this.triggerEvent('input', { value: e.detail.value })
    }
  }
})

