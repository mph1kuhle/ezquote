
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const App = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  })
  const [consultingFocus, setConsultingFocus] = useState('')
  const [projectValue, setProjectValue] = useState('')
  const [leadSources, setLeadSources] = useState([])
  const [biggestChallenge, setBiggestChallenge] = useState('')
  const [wantsQuoteSystem, setWantsQuoteSystem] = useState(false)

  // Generated password (you can change this)
  const correctPassword = 'ODS2024'
  const quoteId = 'CONS' + Math.floor(1000 + Math.random() * 9000)

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (password === correctPassword) {
      setIsAuthenticated(true)
      setCurrentStep(1)
    } else {
      alert('Incorrect password. Please try again.')
    }
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    if (contactInfo.name && contactInfo.email) {
      setCurrentStep(2)
    }
  }

  const handleStep2Submit = (e) => {
    e.preventDefault()
    if (consultingFocus && projectValue) {
      setCurrentStep(3)
    }
  }

  const handleStep3Submit = (e) => {
    e.preventDefault()
    if (biggestChallenge) {
      setCurrentStep(4)
      // Auto scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleLeadSourceChange = (source) => {
    setLeadSources(prev => 
      prev.includes(source) 
        ? prev.filter(s => s !== source)
        : [...prev, source]
    )
  }

  const fadeSlideVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  }

  const totalSteps = 4

  return (
    <div className="min-h-screen bg-white">
      {/* Header with ODS Branding */}
      <header className="bg-deep-blue text-white py-4 px-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Octothorp Digital Services</h1>
            <p className="text-blue-200 text-sm">Streamlining Lead Generation</p>
          </div>
          {isAuthenticated && currentStep > 1 && (
            <div className="text-right">
              <div className="text-sm text-blue-200">Step {currentStep - 1}/{totalSteps}</div>
              <div className="w-32 bg-blue-800 rounded-full h-2 mt-1">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentStep - 1) / totalSteps) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Password Protection Step */}
          {currentStep === 0 && (
            <motion.div
              key="password"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center min-h-[60vh]"
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 w-full max-w-md">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-deep-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Required</h2>
                  <p className="text-gray-600">Enter the access code to continue to your personalized lead generation assessment.</p>
                </div>
                
                <form onSubmit={handlePasswordSubmit}>
                  <div className="mb-6">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Access Code"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-deep-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    Access Assessment
                  </button>
                </form>
                
                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">Powered by Octothorp Digital Services</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 1: Contact Information & Personalization */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Let's Personalize Your Experience</h2>
                <p className="text-gray-600 mb-6">We'd love to get to know you better so we can tailor the perfect lead generation solution for your consulting business.</p>
                
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                      <input
                        type="text"
                        value={contactInfo.name}
                        onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        value={contactInfo.email}
                        onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent outline-none"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={contactInfo.phone}
                        onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                      <input
                        type="text"
                        value={contactInfo.company}
                        onChange={(e) => setContactInfo({...contactInfo, company: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-deep-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg mt-6"
                  >
                    Begin Assessment
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Step 2: Business Overview & Services */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Hi {contactInfo.name}! Your consulting business deserves a system that works as smart as you do.
                </h2>
                <p className="text-xl text-gray-700 mb-8">Let's build something that turns your expertise into consistent leads.</p>
                
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <span className="text-red-500 mr-2">⚠️</span>
                    Sound familiar? We can fix this.
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Inconsistent lead flow between projects',
                      'Spending too much time on unqualified prospects',
                      'Difficulty showcasing your expertise online',
                      'Manual quote processes eating into billable hours',
                      'Competing on price instead of value'
                    ].map((challenge, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="text-red-500 mr-3">•</span>
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button
                  onClick={() => setCurrentStep(3)}
                  className="w-full bg-deep-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg"
                >
                  Show Me How
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Consulting Focus & Expertise */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 mb-8">
                <form onSubmit={handleStep2Submit} className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">What's your primary consulting expertise?</h3>
                    <div className="space-y-3">
                      {[
                        'Business Strategy & Planning',
                        'Operations & Process Improvement',
                        'HR & Organizational Development',
                        'Financial Planning & Analysis',
                        'Digital Transformation',
                        'Marketing & Sales Strategy',
                        'Other specialized consulting'
                      ].map((option, index) => (
                        <label key={index} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            value={option}
                            checked={consultingFocus === option}
                            onChange={(e) => setConsultingFocus(e.target.value)}
                            className="mr-3 text-deep-blue focus:ring-deep-blue"
                          />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">What's your typical project value range?</h3>
                    <div className="space-y-3">
                      {[
                        'R10,000 - R50,000',
                        'R50,000 - R100,000',
                        'R100,000 - R250,000',
                        'R250,000+'
                      ].map((range, index) => (
                        <label key={index} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            value={range}
                            checked={projectValue === range}
                            onChange={(e) => setProjectValue(e.target.value)}
                            className="mr-3 text-deep-blue focus:ring-deep-blue"
                          />
                          <span className="text-gray-700">{range}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={!consultingFocus || !projectValue}
                    className="w-full bg-deep-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    Continue Assessment
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Step 4: Current Lead Generation & Pain Points */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 mb-8">
                <form onSubmit={handleStep3Submit} className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">How do you currently get new clients?</h3>
                    <div className="space-y-3">
                      {[
                        'Referrals from existing clients',
                        'Cold outreach (LinkedIn, email, calls)',
                        'Professional networking events',
                        'Website inquiries',
                        'Social media presence',
                        'I struggle to get consistent leads'
                      ].map((source, index) => (
                        <label key={index} className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={leadSources.includes(source)}
                            onChange={() => handleLeadSourceChange(source)}
                            className="mr-3 text-deep-blue focus:ring-deep-blue"
                          />
                          <span className="text-gray-700">{source}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">What's your biggest challenge in getting quality leads?</h3>
                    <div className="space-y-3">
                      {[
                        'Not enough people know about my services',
                        'Hard to demonstrate credibility to new prospects',
                        'Time-consuming follow-up process',
                        'Competing with cheaper consultants',
                        'Inconsistent pipeline between projects'
                      ].map((challenge, index) => (
                        <label key={index} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            value={challenge}
                            checked={biggestChallenge === challenge}
                            onChange={(e) => setBiggestChallenge(e.target.value)}
                            className="mr-3 text-deep-blue focus:ring-deep-blue"
                          />
                          <span className="text-gray-700">{challenge}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={wantsQuoteSystem}
                        onChange={(e) => setWantsQuoteSystem(e.target.checked)}
                        className="mr-3 text-deep-blue focus:ring-deep-blue"
                      />
                      <span className="text-gray-700 font-medium">I want a system that pre-qualifies prospects and generates instant quotes</span>
                    </label>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={!biggestChallenge}
                    className="w-full bg-deep-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    Get My Custom Solution
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Step 5: Custom Quote */}
          {currentStep === 5 && (
            <motion.div
              key="step5"
              variants={fadeSlideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="bg-soft-gray rounded-xl shadow-lg p-8 mb-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Professional Lead Generation System</h2>
                  <p className="text-xl text-gray-600 mb-4">Designed specifically for {consultingFocus.toLowerCase()} consultants</p>
                  <p className="text-sm text-gray-500">Quote ID: {quoteId}</p>
                </div>
                
                <div className="mb-8">
                  <p className="text-lg text-gray-700 mb-6">
                    Based on your focus on <strong>{consultingFocus}</strong> and typical project values of <strong>{projectValue}</strong>, we'll build you a professional system that:
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {[
                      'Professional consultation request forms that pre-qualify prospects',
                      'Automated quote generation based on project scope and complexity',
                      'Client testimonial showcase to build immediate credibility',
                      'Service package presentation that positions you as the expert choice',
                      'Follow-up automation to nurture leads who aren\'t ready yet',
                      'Analytics dashboard to track your best-performing lead sources'
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="text-green-500 mr-3">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-inner">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Investment Breakdown</h3>
                  <div className="space-y-3 text-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Professional Website Design & Branding</span>
                      <span className="font-semibold">R4,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Custom Quote Generation System</span>
                      <span className="font-semibold">R6,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Client Onboarding Portal</span>
                      <span className="font-semibold">R3,500</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Content Strategy & Copywriting</span>
                      <span className="font-semibold">R2,500</span>
                    </div>
                    <hr className="my-4" />
                    <div className="flex justify-between items-center text-xl font-bold text-deep-blue">
                      <span>Total Investment</span>
                      <span>R16,000</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">Ready to transform your consulting business?</p>
                  <button className="bg-deep-blue text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg">
                    Get Started Today
                  </button>
                </div>
              </div>
              
              <div className="text-center text-sm text-gray-500">
                <p>Quote generated by Octothorp Digital Services</p>
                <p>Building tomorrow's lead generation systems today</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-100 py-6 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-600">© 2024 Octothorp Digital Services. Streamlining lead generation across industries.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
