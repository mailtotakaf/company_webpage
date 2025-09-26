import React, { useState } from 'react'
import { Button } from './ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx'

const ContactForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const apiUrl = "https://epwxqaqria.execute-api.us-west-2.amazonaws.com/contact"

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setResult('')

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })
      const result = await res.json()
      setResult({ type: 'success', message: result.message || "送信成功しました！" })
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      setResult({ type: 'error', message: `送信に失敗しました: ${err.message}` })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <Card 
        className="w-full max-w-md bg-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl" style={{ color: 'var(--brand-blue)' }}>
            お問い合わせ
          </CardTitle>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl font-bold"
          >
          </button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="お名前"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 placeholder-gray-500"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="メールアドレス"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 placeholder-gray-500"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="メッセージ"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full p-3 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 placeholder-gray-500 resize-vertical"
              />
            </div>
            <div className="text-sm text-gray-600 mb-4 text-center" style={{ fontSize: '80%' }}>
              お問い合わせいただきありがとうございます。<br/><br/>
              ※営業日中でのご返信対応となることをご了承ください。
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full text-white"
              style={{ backgroundColor: 'var(--brand-orange)' }}
            >
              {isLoading ? '送信中...' : '送信'}
            </Button>
          </form>
          
          {result && (
            <div className={`mt-4 p-3 rounded-md ${
              result.type === 'success' 
                ? 'bg-green-100 text-green-700 border border-green-300' 
                : 'bg-red-100 text-red-700 border border-red-300'
            }`}>
              {result.message}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ContactForm
