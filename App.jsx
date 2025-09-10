import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Menu, X, ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import ContactForm from './src/components/ContactForm.jsx'
import './App.css'

// Import images
import heroImage from './src/assets/hero_main.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [showContactForm, setShowContactForm] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold" style={{ color: 'var(--brand-blue)' }}>
              革新システム
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">ホーム</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">サービス</a>
              <a href="#business" className="text-gray-700 hover:text-blue-600 transition-colors">事業領域</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">会社概要</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button 
                onClick={() => setShowContactForm(true)}
                className="text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: 'var(--brand-orange)' }}
              >
                お問い合わせ
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t">
              <nav className="flex flex-col space-y-4 mt-4">
                <a href="#home" className="text-gray-700 hover:text-blue-600">ホーム</a>
                <a href="#services" className="text-gray-700 hover:text-blue-600">サービス</a>
                <a href="#business" className="text-gray-700 hover:text-blue-600">事業領域</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600">会社概要</a>
                <Button 
                  onClick={() => setShowContactForm(true)}
                  className="w-full text-white"
                  style={{ backgroundColor: 'var(--brand-orange)' }}
                >
                  お問い合わせ
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="技術と現場の融合" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-white">
          <motion.div 
            className="max-w-4xl"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              伝統産業に革新を。<br />
              <span style={{ color: 'var(--brand-orange)' }}>未来の価値を共に創る</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              問題とは、「あるべき姿」と「現状」とのギャップである。
            </p>
            <p className="text-lg mb-12 text-gray-300 max-w-3xl">
              私たちは「共に創る」姿勢を大切にしています。現場の声に耳を傾け、一緒に考え、未来の価値を形にしていきます。
              AI・画像処理・IoTにより得られるリアルタイムな情報を活かし、データに基づいた分析と現場の視点を組み合わせることにより、
              無駄を省き、効率を高め、持続可能な仕組みを築き、課題解決に挑み、生産性の向上を実現します。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="text-white text-lg px-8 py-4 hover:opacity-90 transition-opacity"
                style={{ backgroundColor: 'var(--brand-orange)' }}
                onClick={() => {
                  document.getElementById('services').scrollIntoView({ 
                    behavior: 'smooth' 
                  })
                }}
              >
                サービスを見る <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button 
                onClick={() => setShowContactForm(true)}
                size="lg" 
                variant="outline" 
                className="text-white border-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4"
              >
                お問い合わせ
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strengths Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: 'var(--brand-blue)' }}>
              私たちの強み
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              最先端技術と現場主義を融合させ、お客様と共に価値を創造します
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                title: "共創パートナーシップ",
                description: "現場と共に創る革新。お客様の現場に深く入り込み、現場の声に真摯に耳を傾け、共に課題を発見し、共に解決策を創造するパートナーです。"
              },
              {
                title: "最先端技術の活用",
                description: "AI・画像処理・IoTの総合力。人工知能、画像処理技術、IoTセンサーネットワークを組み合わせた総合的なソリューションを提供します。"
              },
              {
                title: "データ×現場視点",
                description: "数値と経験の最適な融合。データ分析の結果と現場の感覚を組み合わせることで、より実践的で効果的なソリューションを提供します。"
              },
              {
                title: "知財による競争優位性",
                description: "独自技術で市場をリード。私たちが開発する技術とノウハウは、知的財産として適切に保護され、お客様に独占的な競争優位性をもたらします。"
              }
            ].map((strength, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
                    </div>
                    <CardTitle className="text-xl" style={{ color: 'var(--brand-blue)' }}>
                      {strength.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {strength.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business Areas Section */}
      <section id="business" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: 'var(--brand-blue)' }}>
              革新を届ける3つの領域
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              商店街、製造業、地方再生の各分野で、最新技術による課題解決を実現します
            </p>
          </motion.div>

          <div className="space-y-20">
            {[
              {
                title: "商店街の革新",
                subtitle: "伝統と革新の融合で地域商業を再生",
                description: "日本全国の商店街が直面する高齢化、後継者不足、集客力低下といった課題に対し、最新のデジタル技術で解決策を提供します。AIを活用した顧客行動分析により、来店パターンや購買履歴を詳細に把握し、効果的な販促戦略を立案します。",
                features: ["AIによる顧客行動分析", "画像処理による動線分析", "IoTセンサーによる人流可視化", "地域通貨のデジタル化", "VR/AR商店街体験"],
                reverse: false
              },
              {
                title: "製造業の効率化",
                subtitle: "Industry 4.0を超えた次世代製造業",
                description: "製造業が抱える生産性向上、品質管理、コスト削減、熟練工の技術継承といった複合的な課題に対し、包括的なデジタル変革ソリューションを提供します。IoTセンサーネットワークによる生産ラインの稼働状況監視では、機械の振動、温度、電力消費量などを常時モニタリングします。",
                features: ["IoT生産ライン監視", "画像処理による品質管理", "AI生産計画最適化", "熟練技術のデジタル化", "予知保全システム"],
                reverse: true
              },
              {
                title: "地方再生の支援",
                subtitle: "データドリブンな地域活性化戦略",
                description: "人口減少、地域経済の衰退、観光客誘致、地域資源の活用といった地方が抱える構造的課題に対し、データサイエンスと現地密着型のアプローチを組み合わせた革新的な解決策を提供します。AIを活用した地域資源分析では、観光地の魅力度、特産品のポテンシャルを客観的に評価します。",
                features: ["AI地域資源分析", "観光客行動分析", "スマート農業支援", "移住マッチング", "インフラ監視システム"],
                reverse: false
              }
            ].map((area, index) => (
              <motion.div 
                key={index}
                className={`flex flex-col ${area.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="lg:w-1/2">
                  <div className="w-full h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-6xl mb-4">🏢</div>
                      <h3 className="text-2xl font-bold">{area.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 space-y-6">
                  <div>
                    <Badge 
                      className="mb-4 text-white"
                      style={{ backgroundColor: 'var(--brand-orange)' }}
                    >
                      {area.subtitle}
                    </Badge>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--brand-blue)' }}>
                      {area.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                      {area.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {area.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div 
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: 'var(--brand-green)' }}
                        ></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: 'var(--brand-blue)' }}>
              私たちについて
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12">
            <motion.div {...fadeInUp}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-center" style={{ color: 'var(--brand-blue)' }}>
                    ミッション
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-gray-700 leading-relaxed text-center">
                    伝統産業に革新的なシステム開発と知財を提供し、データに基づいた効率化と持続可能な成長を通じて、
                    社会全体の生産性向上と未来の価値創造に貢献する。
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-center" style={{ color: 'var(--brand-blue)' }}>
                    ビジョン
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-gray-700 leading-relaxed text-center">
                    AI・画像処理・IoTの最先端技術と「共に創る」現場主義を融合させ、
                    限られた分野に特化し、他にはない独自のサービスを通じて、お客様が競争で一歩先を行けるよう支援します。
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp}>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-center" style={{ color: 'var(--brand-blue)' }}>
                    バリュー
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { title: "共創", description: "顧客と共に課題を深く理解し、共に解決策を創造する" },
                      { title: "革新", description: "既存の枠にとらわれず、常に新しい技術とアイデアで社会に価値を提供する" },
                      { title: "現場主義", description: "データだけでなく、現場の生の声と視点を重視し、実践的なソリューションを追求する" },
                      { title: "持続可能性", description: "短期的な成果だけでなく、長期的な視点で持続可能な仕組みと成長を追求する" }
                    ].map((value, index) => (
                      <div key={index} className="space-y-2">
                        <h4 className="font-semibold text-lg" style={{ color: 'var(--brand-orange)' }}>
                          {value.title}
                        </h4>
                        <p className="text-gray-600">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: 'var(--brand-blue)' }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              一緒に未来の価値を創造しませんか？
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              お客様の課題をお聞かせください。最適なソリューションをご提案いたします。
            </p>
            <Button 
              onClick={() => setShowContactForm(true)}
              size="lg" 
              className="text-blue-900 hover:opacity-90 transition-opacity text-lg px-8 py-4"
              style={{ backgroundColor: 'var(--brand-orange)' }}
            >
              お問い合わせはこちら <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--brand-orange)' }}>
                革新システム
              </h3>
              <p className="text-gray-400">
                伝統産業に革新を。未来の価値を共に創る
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">サービス</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI・画像処理・IoT</li>
                <li>データ分析</li>
                <li>システム開発</li>
                <li>コンサルティング</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">事業領域</h4>
              <ul className="space-y-2 text-gray-400">
                <li>商店街の革新</li>
                <li>製造業の効率化</li>
                <li>地方再生の支援</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">お問い合わせ</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>info@example.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>03-1234-5678</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>東京都渋谷区</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 革新システム. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Contact Form Modal */}
      {showContactForm && (
        <ContactForm onClose={() => setShowContactForm(false)} />
      )}
    </div>
  )
}

export default App
